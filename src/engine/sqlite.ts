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

// Converte Record<string, PosicaoAtivo> -> linhas e faz UPSERT em transação
export async function salvarCarteiraSqlite(
	db: SQLite.SQLiteDatabase,
	carteira: Carteira,
): Promise<void> {
	const entradas = Object.entries(carteira);

	await db.withTransactionAsync(async () => {
		for (const [ticker, pos] of entradas) {
			await db.runAsync(
				`
        INSERT INTO posicoes (ticker, quantidade, preco_anterior, preco_atual)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(ticker) DO UPDATE SET
          quantidade = excluded.quantidade,
          preco_anterior = excluded.preco_anterior,
          preco_atual = excluded.preco_atual
        `,
				[
					ticker.toUpperCase(),
					pos.quantidade,
					pos.precoAnterior,
					pos.precoAtual,
				],
			);
		}
	});
}

// Reconstrói o objeto Carteira a partir das linhas do SQLite
export async function carregarCarteiraSqlite(
	db: SQLite.SQLiteDatabase,
): Promise<Carteira> {
	const linhas = await db.getAllAsync<LinhaCarteira>(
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
	return carteira;
}

// Atualização pontual de preço (ideal para polling/cotação em tempo real)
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

// export const db = await abrirBancoCarteira();

// export async function preencheCarteira(
// 	db: Promise<SQLite.SQLiteDatabase>,
// 	carteiraZero: Carteira,
// ) {
// 	console.log(carteiraZero);
// 	console.log("************************************");
// 	console.log(Object.keys(carteiraZero));
// 	for (const ticker in Object.keys(carteiraZero)) {
// 		const posicaoAtivo = carteiraZero[ticker];
// 		salvarCarteiraSqlite(await db, { [ticker]: posicaoAtivo });
// 	}
// 	(await db).runAsync("DELETE FROM posicoes WHERE ticker = ?", ["ABCB4"]);
// 	const carteira = carregarCarteiraSqlite(await db);
// 	console.log("Carteira SQLite:", JSON.stringify(carteira, null, 2));

// 	// const x = 0;
// 	// carteiraZero.entries.forEach(encheCarteira);
// 	// carteiraZero.entries.map(encheCarteira),
// 	//     {
// 	//         quantidade: carteiraZero[]
// 	//     }
// 	// );
// }

export async function preencheCarteira(
	db: SQLite.SQLiteDatabase,
	carteiraZero: Carteira,
) {
	for (const [ticker, posicaoAtivo] of Object.entries(carteiraZero)) {
		await salvarCarteiraSqlite(db, { [ticker]: posicaoAtivo });
	}
	await db.runAsync("DELETE FROM posicoes WHERE ticker = ?", ["ABCB4"]);
	const carteira = await carregarCarteiraSqlite(db);
	console.log("Carteira SQLite:", JSON.stringify(carteira, null, 2));
	return carteira;
}
