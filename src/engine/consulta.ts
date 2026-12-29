import { Platform } from "react-native";

export interface Busca {
	nome: string;
	valor: number;
	pregao: string;
}

export async function consulta(
	symbol: string,
	data_: string = new Date().toISOString().split("T")[0],
): Promise<Busca> {
	const ticker = symbol.trim().toUpperCase();
	const data1 = Math.floor(new Date(`${data_}T23:59:59Z`).getTime() / 1000);
	const data2 = data1 - 10 * 24 * 3600;

	const yahooUrl = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}.SA?period1=${data2}&period2=${data1}&interval=1d`;

	let url = yahooUrl;
	if (Platform.OS === "web") {
		const corsProxyKey = process.env.EXPO_PUBLIC_CORSPROXY_KEY;
		if (!corsProxyKey) {
			throw new Error("EXPO_PUBLIC_CORSPROXY_KEY não configurada");
		}
		url = `https://corsproxy.io/?key=${corsProxyKey}&url=${encodeURIComponent(yahooUrl)}`;
	}

	const resposta = await fetch(url, {
		headers: {
			Accept: "application/json",
		},
	});

	if (!resposta.ok) {
		throw new Error(`HTTP ${resposta.status} ao consultar ${ticker}`);
	}

	const texto = await resposta.text();
	const json = JSON.parse(texto);
	const resultado = json?.chart?.result?.[0];

	if (!resultado) {
		throw new Error(`Sem dados retornados para ${ticker}`);
	}

	const meta = resultado.meta ?? {};
	const adjArray = resultado?.indicators?.adjclose?.[0]?.adjclose;
	const ultimoAdj =
		Array.isArray(adjArray) && adjArray.length > 0
			? adjArray[adjArray.length - 1]
			: undefined;

	const valor = Number(
		ultimoAdj ?? meta.regularMarketPrice ?? meta.chartPreviousClose ?? 0,
	);

	if (!Number.isFinite(valor) || valor <= 0) {
		throw new Error(`Preço inválido para ${ticker}`);
	}

	const timestamps: number[] = Array.isArray(resultado.timestamp)
		? resultado.timestamp
		: [];
	const ultimoTs = timestamps[timestamps.length - 1];
	const pregao = ultimoTs
		? new Date(ultimoTs * 1000).toISOString().split("T")[0]
		: data_;

	return {
		nome: String(meta.longName || meta.shortName || ticker),
		valor,
		pregao,
	};
}
