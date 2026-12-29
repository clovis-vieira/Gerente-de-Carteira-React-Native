import {
	carregarCarteiraSqlite,
	atualizarPrecoSqlite,
	carregarMovimentacoesSqlite,
} from "db/sqlite";
import { consulta } from "./consulta";

export async function atualizarCarteira() {
	const carteira = await carregarCarteiraSqlite();
	const chaves = Object.keys(carteira);
	for (let j = 0; j < Object.keys(carteira).length; j++) {
		const resposta = await consulta(chaves[j]);
		const ticker = chaves[j];
		const valor = resposta.valor;
		await atualizarPrecoSqlite(ticker, valor);
	}
	console.log(await carregarCarteiraSqlite());
	console.log(await carregarMovimentacoesSqlite());
}
