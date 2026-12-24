// import fs from "node:fs";
// import path from "node:path";

// interface Ativo {
// 	ticker: string;
// 	nome: string;
// 	valor: string;
// 	quantidade: string;
// }

// let ativo: Ativo = {
// 	ticker: "ABEV3.SA",
// 	nome: "Ambev SA",
// 	valor: "17.5",
// 	quantidade: "1000",
// };

// type Ativo = {
// 	id: number;
// 	nome: string;
// 	quantidade: number;
// 	precoAnterior: number;
// 	precoAtual: number;
// };
// type Ativo2 = {
// 	id: number;
// 	quantidade: number;
// 	precoAnterior: number;
// 	precoAtual: number;
// };
// let carteira: Ativo[] = [];
// let Chave: string;

// import { carregarCarteiraSqlite, abrirBancoCarteira } from "@/engine/sqlite";

// export interface PosicaoAtivo {
// 	id: number;
// 	quantidade: number;
// 	precoAnterior: number;
// 	precoAtual: number;
// }

// export type Carteira = Record<string, PosicaoAtivo>;

import {
	abrirBancoCarteira,
	carregarCarteiraSqlite,
	type Carteira,
	type PosicaoAtivo,
} from "@/engine/sqlite";

export type { Carteira, PosicaoAtivo };

export let carteiraZero: Carteira = {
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
	VALE3: { quantidade: 1250, precoAnterior: 0, precoAtual: 0 },
	MATD3: { quantidade: 1250, precoAnterior: 0, precoAtual: 0 },
};

const db = abrirBancoCarteira();

export let carteira = await carregarCarteiraSqlite(await db);

// {
// 	BBAS3: { id: 0, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	ITSA4: { id: 1, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	ITUB4: { id: 2, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	TSLA34: { id: 3, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	VALE3: { id: 4, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	BBSE3: { id: 5, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	ABCB4: { id: 6, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	BEEF3: { id: 7, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	PSSA3: { id: 8, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	TAEE3: { id: 9, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	BRCR11: { id: 10, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	BTLG11: { id: 11, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	CNES11: { id: 12, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	HGRE11: { id: 13, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	HGRU11: { id: 14, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	JSRE11: { id: 15, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	RBHG11: { id: 16, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	RBRY11: { id: 17, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	RZAK11: { id: 18, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	VGIR11: { id: 19, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	TRXF11: { id: 20, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// 	PETR4: { id: 21, quantidade: 100, precoAnterior: 0, precoAtual: 0 },
// };

export async function carregarCarteiraDoBanco(): Promise<Carteira> {
	const db = await abrirBancoCarteira();
	return carregarCarteiraSqlite(db);
}
