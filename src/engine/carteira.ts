import {
	abrirBancoCarteira,
	carregarCarteiraSqlite,
	garantirCarteiraInicial,
	type Carteira,
	type PosicaoAtivo,
} from "@/db/sqlite";

export type { Carteira, PosicaoAtivo };

export const carteiraZero: Carteira = {
	PETR4: {
		quantidade: 2000,
		precoAnterior: 0,
		precoAtual: 0,
	},
	ABEV3: {
		quantidade: 150,
		precoAnterior: 0,
		precoAtual: 0,
	},
	PETR3: {
		quantidade: 300,
		precoAnterior: 0,
		precoAtual: 0,
	},
	ITUB4: {
		quantidade: 450,
		precoAnterior: 0,
		precoAtual: 0,
	},
	ITSA4: {
		quantidade: 250,
		precoAnterior: 0,
		precoAtual: 0,
	},
	VALE3: {
		quantidade: 1250,
		precoAnterior: 0,
		precoAtual: 0,
	},
	MATD3: {
		quantidade: 1250,
		precoAnterior: 0,
		precoAtual: 0,
	},
};

export async function carregarCarteiraDoBanco(): Promise<Carteira> {
	const db = await abrirBancoCarteira();
	await garantirCarteiraInicial(db, carteiraZero);
	return carregarCarteiraSqlite(db);
}
