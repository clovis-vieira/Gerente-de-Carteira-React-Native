import * as SQLite from "expo-sqlite";

export interface PosicaoAtivo {
	id?: number;
	quantidade: number;
	precoAnterior: number;
	precoAtual: number;
}

export type Carteira = Record<string, PosicaoAtivo>;

interface LinhaCarteira {
	ticker: string;
	quantidade: number;
	preco_anterior: number;
	preco_atual: number;
}

interface LinhaCount {
	total: number;
}

export async function abrirBancoCarteira() {
	const db = await SQLite.openDatabaseAsync("carteira.db");
	await db.execAsync(`
		PRAGMA journal_mode = 'wal';
		CREATE TABLE IF NOT EXISTS posicoes (
			ticker TEXT PRIMARY KEY NOT NULL,
			quantidade REAL NOT NULL,
			preco_anterior REAL NOT NULL,
			preco_atual REAL NOT NULL
		);
	`);
	return db;
}

export async function salvarCarteiraSqlite(
	db: SQLite.SQLiteDatabase,
	carteira: Carteira,
): Promise<void> {
	const entradas = Object.entries(carteira);

	await db.withTransactionAsync(async () => {
		for (const [ticker, pos] of entradas) {
			const chave = ticker.trim().toUpperCase();
			if (!chave) continue;

			await db.runAsync(
				`
				INSERT INTO posicoes (ticker, quantidade, preco_anterior, preco_atual)
				VALUES (?, ?, ?, ?)
				ON CONFLICT(ticker) DO UPDATE SET
					quantidade = excluded.quantidade,
					preco_anterior = excluded.preco_anterior,
					preco_atual = excluded.preco_atual
				`,
				[chave, pos.quantidade, pos.precoAnterior, pos.precoAtual],
			);
		}
	});
}

export async function garantirCarteiraInicial(
	db: SQLite.SQLiteDatabase,
	carteiraInicial: Carteira,
): Promise<void> {
	const rows = await db.getAllAsync<LinhaCount>(
		"SELECT COUNT(*) AS total FROM posicoes",
	);
	const total = rows[0]?.total ?? 0;

	if (total > 0) return;

	await salvarCarteiraSqlite(db, carteiraInicial);
}

export async function carregarCarteiraSqlite(
	db: SQLite.SQLiteDatabase,
): Promise<Carteira> {
	const linhas = await db.getAllAsync<LinhaCarteira>(
		"SELECT ticker, quantidade, preco_anterior, preco_atual FROM posicoes ORDER BY ticker ASC",
	);

	const carteira: Carteira = {};
	linhas.forEach((linha, idx) => {
		carteira[linha.ticker] = {
			id: idx,
			quantidade: linha.quantidade,
			precoAnterior: linha.preco_anterior,
			precoAtual: linha.preco_atual,
		};
	});
	return carteira;
}
export async function recuperarAtivoSqlite(
	db: SQLite.SQLiteDatabase,
	ticker: string,
): Promise<PosicaoAtivo> {
	const ativo = await db.getAllAsync<LinhaCarteira>(
		"SELECT ticker, quantidade, preco_anterior, preco_atual FROM posicoes WHERE TICKER = ?",
		[ticker],
	);

	console.log(ativo[0]);

	const resposta: PosicaoAtivo = {
		id: 0,
		quantidade: ativo[0].quantidade,
		precoAnterior: ativo[0].preco_anterior,
		precoAtual: ativo[0].preco_atual,
	};
	return resposta;
}

export async function atualizarPrecoSqlite(
	db: SQLite.SQLiteDatabase,
	ticker: string,
	novoPrecoAtual: number,
): Promise<void> {
	const chave = ticker.trim().toUpperCase();
	await db.runAsync(
		`
		UPDATE posicoes
		SET preco_anterior = preco_atual,
			preco_atual = ?
		WHERE ticker = ?
		`,
		[novoPrecoAtual, chave],
	);
}
