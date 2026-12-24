import { carteiraZero } from "./../engine/carteira";
import * as SQLite from "expo-sqlite";

export interface PosicaoAtivo {
	quantidade: number;
	precoAnterior: number;
	precoAtual: number;
}

export type Carteira = Record<string, PosicaoAtivo>;

interface LinhaPosicao {
	ticker: string;
	quantidade: number;
	preco_anterior: number;
	preco_atual: number;
}

enum status {
	Pendente = 0,
	Entregue = 1,
	Cancelado = 2,
}

type LinhaPosicao2 = {
	ticker: string;
	quantidade: number;
	preco_anterior: number;
	preco_atual?: number;
};

let dbPromise: Promise<SQLite.SQLiteDatabase> | null = null;

export function getDb(): Promise<SQLite.SQLiteDatabase> {
	if (!dbPromise) {
		dbPromise = (async () => {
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
		})();
	}
	return dbPromise;
}

export async function carregarCarteiraDoDb(): Promise<Carteira> {
	const db = await getDb();
	const linhas = await db.getAllAsync<LinhaPosicao>(
		"SELECT ticker, quantidade, preco_anterior, preco_atual FROM posicoes",
	);

	const carteira: Carteira = {};
	for (const linha of linhas) {
		carteira[linha.ticker] = {
			quantidade: linha.quantidade,
			precoAnterior: linha.preco_anterior,
			precoAtual: linha.preco_atual,
		};
	}
	console.log(carteira);
	return carteira;
}
export async function carregarCarteiraDoDbTeste(): Promise<Carteira> {
	const db = await getDb();
	const linhas = await db.getAllAsync<LinhaPosicao>(
		"SELECT * FROM posicoes WHERE ticker='PETR4'",
	);

	const carteira: Carteira = {};
	for (const linha of linhas) {
		carteira[linha.ticker] = {
			quantidade: linha.quantidade,
			precoAnterior: linha.preco_anterior,
			precoAtual: linha.preco_atual,
		};
	}
	return carteira;
}

export async function upsertPosicaoNoDb(
	ticker: string,
	posicao: PosicaoAtivo,
): Promise<void> {
	const db = await getDb();
	const chave = ticker.trim().toUpperCase();

	await db.runAsync(
		`
		INSERT INTO posicoes (ticker, quantidade, preco_anterior, preco_atual)
		VALUES (?, ?, ?, ?)
		ON CONFLICT(ticker) DO UPDATE SET
			quantidade = excluded.quantidade,
			preco_anterior = excluded.preco_anterior,
			preco_atual = excluded.preco_atual
		`,
		[chave, posicao.quantidade, posicao.precoAnterior, posicao.precoAtual],
	);
}

export async function updatePosicaoNoDb(
	ticker: string,
	posicao: PosicaoAtivo,
): Promise<void> {
	const db = await getDb();
	const chave = ticker.trim().toUpperCase();

	await db.runAsync(
		`
		UPDATE posicoes 
        SET quantidade = ${posicao.quantidade}, 
        preco_anterior = ${posicao.precoAnterior}, 
        preco_atual = ${posicao.precoAtual}
        WHERE posicoes.ticker = '${chave}';
        commit;
		`,
	);
}

export async function removerPosicaoNoDb(ticker: string): Promise<void> {
	const db = await getDb();
	const chave = ticker.trim().toUpperCase();
	await db.runAsync("DELETE FROM posicoes WHERE ticker = ?", [chave]);
}

export async function seedCarteiraSeVazia(
	carteiraInicial: Carteira,
): Promise<Carteira> {
	const atual = await carregarCarteiraDoDb();
	if (Object.keys(atual).length > 0) {
		return atual;
	}

	const db = await getDb();
	await db.withTransactionAsync(async () => {
		for (const [ticker, pos] of Object.entries(carteiraInicial)) {
			await upsertPosicaoNoDb(ticker, pos);
		}
	});

	return carregarCarteiraDoDb();
}

export async function registrarCotacao(
	carteiraAtual: Carteira,
	ticker: string,
	novoPreco: number,
): Promise<Carteira> {
	const chave = ticker.trim().toUpperCase();
	const existente = carteiraAtual[chave];
	if (!existente) return carteiraAtual;

	const atualizada: PosicaoAtivo = {
		...existente,
		precoAnterior: existente.precoAtual,
		precoAtual: novoPreco,
	};

	await upsertPosicaoNoDb(chave, atualizada);

	return {
		...carteiraAtual,
		[chave]: atualizada,
	};
}

export async function comprarOuAjustarPosicao(
	carteiraAtual: Carteira,
	ticker: string,
	quantidade: number,
	precoAtual: number,
): Promise<Carteira> {
	const chave = ticker.trim().toUpperCase();
	const anterior = carteiraAtual[chave]?.precoAtual ?? precoAtual;

	const novaPosicao: PosicaoAtivo = {
		quantidade,
		precoAnterior: anterior,
		precoAtual,
	};

	await upsertPosicaoNoDb(chave, novaPosicao);

	return {
		...carteiraAtual,
		[chave]: novaPosicao,
	};
}

async function encheCarteira(ticker: string, posAtivo: PosicaoAtivo) {
	await upsertPosicaoNoDb(ticker, posAtivo);
	return;
}
