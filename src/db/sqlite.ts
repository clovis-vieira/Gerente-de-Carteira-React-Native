import * as SQLite from "expo-sqlite";

export interface PosicaoAtivo {
	id?: number;
	ticker: string;
	nome: string;
	quantidade: number;
	precoAnterior: number;
	precoAtual: number;
	dataPregao: string;
}

export interface PosicaoHistorico {
	id?: number;
	operacao: string;
	ticker: string;
	quantidade: number;
	preco: number;
	dataTransacao?: string;
	data_transacao?: string;
}

export type LinhaMovimentacoes = {
	id: number;
	operacao: string;
	ticker: string;
	quantidade: number;
	preco: number;
	dataTransacao?: string;
	data_transacao?: string;
};

export type Carteira = Record<string, PosicaoAtivo>;

export type Movimentacoes = Record<number, PosicaoHistorico>;
interface LinhaCarteira {
	ticker: string;
	nome: string;
	quantidade: number;
	preco_anterior: number;
	preco_atual: number;
	data_pregao: string;
}

interface LinhaCount {
	total: number;
}

const NOME_BANCO = "carteira.db";

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;
let schemaInicializadoPara: SQLite.SQLiteDatabase | null = null;

async function garantirSchema(db: SQLite.SQLiteDatabase): Promise<void> {
	if (schemaInicializadoPara === db) return;

	await db.execAsync(`
		PRAGMA journal_mode = 'wal';
		CREATE TABLE IF NOT EXISTS posicoes (
			ticker TEXT PRIMARY KEY NOT NULL,
			nome TEXT NOT NULL,
			quantidade REAL NOT NULL,
			preco_anterior REAL NOT NULL,
			preco_atual REAL NOT NULL,
			data_pregao TEXT NOT NULL
		);
		CREATE TABLE IF NOT EXISTS movimentacoes (
			id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
			operacao TEXT NOT NULL,
			ticker TEXT NOT NULL,
			quantidade REAL NOT NULL,
			preco REAL NOT NULL,
			data_transacao TEXT NOT NULL
		);
	`);

	schemaInicializadoPara = db;
}

async function obterBanco(
	db?: SQLite.SQLiteDatabase,
): Promise<SQLite.SQLiteDatabase> {
	if (db) {
		await garantirSchema(db);
		return db;
	}

	if (!dbPromise) {
		dbPromise = (async () => {
			const conn = await SQLite.openDatabaseAsync(NOME_BANCO);
			await garantirSchema(conn);
			return conn;
		})().catch((err) => {
			dbPromise = null;
			throw err;
		});
	}

	return dbPromise;
}

export async function abrirBancoCarteira(): Promise<SQLite.SQLiteDatabase> {
	try {
		return await obterBanco();
	} catch (e) {
		console.warn("Erro em abrir a database", e);
		throw e;
	}
}

export async function resetDatabase(): Promise<SQLite.SQLiteDatabase> {
	const db = await obterBanco();
	await db.execAsync(`
		DROP TABLE IF EXISTS posicoes;
		DROP TABLE IF EXISTS movimentacoes;
	`);
	schemaInicializadoPara = null;
	await garantirSchema(db);
	console.log("Tabelas recriadas");
	return db;
}

export async function apagarPosicao(
	ticker: string,
	db?: SQLite.SQLiteDatabase,
): Promise<void> {
	const conn = await obterBanco(db);
	const chave = ticker.trim().toUpperCase();
	if (!chave) return;

	await conn.runAsync("DELETE FROM posicoes WHERE ticker = ?", [chave]);
}

export async function apagarRegistro(
	ticker: string,
	db?: SQLite.SQLiteDatabase,
): Promise<void> {
	const chave = ticker.trim().toUpperCase();
	if (!chave) return;

	try {
		const conn = await obterBanco(db);
		await conn.withTransactionAsync(async () => {
			await conn.runAsync("DELETE FROM posicoes WHERE ticker = ?", [
				chave,
			]);
			await conn.runAsync("DELETE FROM movimentacoes WHERE ticker = ?", [
				chave,
			]);
		});
	} catch (e) {
		console.error(`Erro em apagar o ticker ${chave}`, e);
		throw e;
	}
}

export async function salvarCarteiraSqlite(
	posicao: PosicaoAtivo,
	db?: SQLite.SQLiteDatabase,
): Promise<void> {
	const conn = await obterBanco(db);
	const chave = posicao.ticker.trim().toUpperCase();
	if (!chave) {
		throw new Error("Ticker inválido ao salvar posição.");
	}

	const nomeSeguro = (posicao.nome || chave).trim();
	const dataSegura =
		posicao.dataPregao || new Date().toISOString().split("T")[0];

	try {
		await conn.runAsync(
			`
			INSERT INTO posicoes (
				ticker, nome, quantidade, preco_anterior, preco_atual, data_pregao
			)
			VALUES (?, ?, ?, ?, ?, ?)
			ON CONFLICT(ticker) DO UPDATE SET
				nome = excluded.nome,
				quantidade = excluded.quantidade,
				preco_anterior = excluded.preco_anterior,
				preco_atual = excluded.preco_atual,
				data_pregao = excluded.data_pregao
			`,
			[
				chave,
				nomeSeguro,
				Number(posicao.quantidade) || 0,
				Number(posicao.precoAnterior) || 0,
				Number(posicao.precoAtual) || 0,
				dataSegura,
			],
		);
	} catch (e) {
		console.error("Erro no salvamento de posições", e);
		throw e;
	}
}

export async function salvarMovimentacaoSqlite(
	entrada: PosicaoHistorico,
	db?: SQLite.SQLiteDatabase,
): Promise<void> {
	const conn = await obterBanco(db);
	const chave = entrada.ticker.trim().toUpperCase();
	if (!chave) {
		throw new Error("Ticker inválido ao salvar movimentação.");
	}

	const dataSegura =
		entrada.dataTransacao || new Date().toISOString().split("T")[0];
	const operacaoSegura = entrada.operacao || "";

	try {
		await conn.runAsync(
			`
			INSERT INTO movimentacoes (
				operacao, ticker, quantidade, preco, data_transacao
			)
			VALUES (?, ?, ?, ?, ?)
			`,
			[
				operacaoSegura,
				chave,
				Number(entrada.quantidade) || 0,
				Number(entrada.preco) || 0,
				dataSegura,
			],
		);
	} catch (e) {
		console.error("Erro no salvamento da transação", e);
		throw e;
	}
}

export async function garantirCarteiraInicial(
	carteiraInicial: Carteira,
	db?: SQLite.SQLiteDatabase,
): Promise<void> {
	const conn = await obterBanco(db);
	const rows = await conn.getAllAsync<LinhaCount>(
		"SELECT COUNT(*) AS total FROM posicoes",
	);
	const total = rows[0]?.total ?? 0;

	if (total > 0) return;

	await conn.withTransactionAsync(async () => {
		for (const [ticker, pos] of Object.entries(carteiraInicial)) {
			const chave = (pos.ticker || ticker).trim().toUpperCase();
			if (!chave) continue;

			await salvarCarteiraSqlite(
				{
					...pos,
					ticker: chave,
					nome: pos.nome || chave,
				},
				conn,
			);
		}
	});
}

export async function carregarCarteiraSqlite(
	db?: SQLite.SQLiteDatabase,
): Promise<Carteira> {
	const conn = await obterBanco(db);
	const linhas = await conn.getAllAsync<LinhaCarteira>(
		`
		SELECT ticker, nome, quantidade, preco_anterior, preco_atual, data_pregao
		FROM posicoes
		ORDER BY ticker ASC
		`,
	);

	const carteira: Carteira = {};
	linhas.forEach((linha, idx) => {
		carteira[linha.ticker] = {
			id: idx,
			ticker: linha.ticker,
			nome: linha.nome,
			quantidade: linha.quantidade,
			precoAnterior: linha.preco_anterior,
			precoAtual: linha.preco_atual,
			dataPregao: linha.data_pregao,
		};
	});

	return carteira;
}

export async function carregarMovimentacoesSqlite(
	db?: SQLite.SQLiteDatabase,
): Promise<Movimentacoes> {
	const conn = await obterBanco(db);
	const linhas = await conn.getAllAsync<LinhaMovimentacoes>(
		`
		SELECT id, operacao, ticker, quantidade, preco, data_transacao
		FROM movimentacoes
		ORDER BY id ASC
		`,
	);

	const movimentacoes: Movimentacoes = {};
	linhas.forEach((linha, idx) => {
		movimentacoes[linha.id] = {
			id: linha.id,
			operacao: linha.operacao,
			ticker: linha.ticker,
			quantidade: linha.quantidade,
			preco: linha.preco,
			dataTransacao: linha.data_transacao,
		};
	});

	return movimentacoes;
}

export async function recuperarAtivoSqlite(
	ticker: string,
	db?: SQLite.SQLiteDatabase,
): Promise<PosicaoAtivo | null> {
	const chave = ticker.trim().toUpperCase();
	if (!chave) return null;

	try {
		const conn = await obterBanco(db);
		const linhas = await conn.getAllAsync<LinhaCarteira>(
			`
			SELECT ticker, nome, quantidade, preco_anterior, preco_atual, data_pregao
			FROM posicoes
			WHERE ticker = ?
			`,
			[chave],
		);

		if (linhas.length === 0) return null;

		const linha = linhas[0];
		return {
			id: 0,
			ticker: linha.ticker,
			nome: linha.nome,
			quantidade: linha.quantidade,
			precoAnterior: linha.preco_anterior,
			precoAtual: linha.preco_atual,
			dataPregao: linha.data_pregao,
		};
	} catch (e) {
		console.warn("Erro na recuperação de ativos", e);
		throw e;
	}
}

export async function atualizarPrecoSqlite(
	ticker: string,
	novoPrecoAtual: number,
	db?: SQLite.SQLiteDatabase,
): Promise<void> {
	const conn = await obterBanco(db);
	const chave = ticker.trim().toUpperCase();
	await conn.runAsync(
		`
		UPDATE posicoes
		SET preco_atual = ?
		WHERE ticker = ?
		`,
		[Number(novoPrecoAtual) || 0, chave],
	);
}
