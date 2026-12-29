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
	const data1 = new Date(data_ + "T23:59:59Z").getTime() / 1000;
	const data2 =
		new Date(data_ + "T23:59:59Z").getTime() / 1000 - 10 * (24 * 3600);

	const corsProxyKey = process.env.EXPO_PUBLIC_CORSPROXY_KEY;

	if (!corsProxyKey) {
		throw new Error("EXPO_PUBLIC_CORSPROXY_KEY não configurada");
	}

	const url = `https://query1.finance.yahoo.com/v8/finance/chart/${symbol}.SA?period1=${data2}&period2=${data1}&interval=1d`;

	const url2 =
		Platform.OS === "web"
			? `https://corsproxy.io/?key=${corsProxyKey}&url=https%3A%2F%2Fquery1.finance.yahoo.com/v8/finance/chart/${symbol}.SA?period1=${data2}&period2=${data1}&interval=1d`
			: url;

	const myHeaders = new Headers({
		"User-Agent":
			"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/100.0.4896.88 Safari/537.36",
		"Accept-Language": "en-US,en;q=0.9",
		"Accept-Encoding": "gzip, deflate, br",
		Connection: "keep-alive",
		Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.9",
		"Upgrade-Insecure-Requests": "1",
	});

	let x = await fetch(url2, { headers: myHeaders });
	let y = await x.text().then((y) => JSON.parse(y));
	const nome = await y.chart.result[0].meta.longName;
	const tam = await y.chart.result[0].indicators.adjclose.length;
	const tam2 =
		await y.chart.result[0].indicators.adjclose[tam - 1].adjclose.length;
	const valor = Number(
		await y.chart.result[0].indicators.adjclose[tam - 1].adjclose[tam2 - 1],
	);
	const pregao = new Date(
		(await y.chart.result[0].timestamp[
			y.chart.result[0].timestamp.length - 1
		]) * 1000,
	)
		.toISOString()
		.split("T")[0];

	return { nome: await nome, valor: await valor, pregao: await pregao };
}
