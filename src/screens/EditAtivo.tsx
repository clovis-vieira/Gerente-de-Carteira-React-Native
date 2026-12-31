import { StyleSheet, Text, TextInput, View } from "react-native";
import { useState, useEffect } from "react";
import {
	salvarCarteiraSqlite,
	type PosicaoAtivo,
	carregarCarteiraSqlite,
	carregarMovimentacoesSqlite,
	recuperarAtivoSqlite,
	apagarPosicao,
	apagarRegistro,
} from "@/db/sqlite";
import { consulta } from "@/engine/consulta";
import { Botao } from "@/components/Botao";

type tipoModo = number;

export const EditAtivo = () => {
	const [ticker, setTicker] = useState("");
	const [quantidade, setQuantidade] = useState("");
	const [preco, setPreco] = useState("");
	const [dataCompra, setDataCompra] = useState("");
	const [precoAnterior, setPrecoAnterior] = useState("");
	const [nome, setNome] = useState("");
	const [dataPregao, setDataPregao] = useState("");

	async function apagarAtivo() {
		await apagarPosicao(ticker.trim().toUpperCase());
		await apagarRegistro(ticker.trim().toUpperCase());
		limparTela();
	}

	async function buscaCotacao() {
		const simbolo = String(ticker.toUpperCase().trim());
		setTicker(simbolo);
		if (simbolo.length < 5) return;
		try {
			const resposta = await consulta(simbolo);
			if (Number.isFinite(resposta.valor) && resposta.valor > 0) {
				setPreco(String(resposta.valor));
				const valores = await buscarAtivo();
				if (valores) {
					setQuantidade(String(valores.quantidade));
					setPrecoAnterior(String(valores.precoAnterior));
					setNome(valores.nome);
					setDataPregao(valores.dataPregao);
				}
			}
		} catch (e) {
			console.warn(`Houve um erro na consulta ao ativo ${simbolo}`, e);
		}
	}

	function limparTela() {
		setQuantidade("");
		setTicker("");
		setNome("");
		setPreco("");
		setPrecoAnterior("");
		setDataCompra("");
		setDataPregao("");
	}

	async function atualizarAtivo() {
		const posicaoAtivo: PosicaoAtivo = {
			quantidade: Number(quantidade),
			precoAnterior: Number(precoAnterior.replace(",", ".")),
			precoAtual: Number(preco.replace(",", ".")),
			ticker: ticker.trim().toUpperCase(),
			nome: nome.trim(),
			dataPregao:
				dataPregao ||
				dataCompra ||
				new Date().toISOString().split("T")[0],
		};

		await salvarCarteiraSqlite(posicaoAtivo);
		const carteira = await carregarCarteiraSqlite();
		console.log("Carteira SQLite:", JSON.stringify(carteira, null, 2));
		limparTela();
	}

	async function buscarAtivo() {
		const simbolo = ticker.trim().toUpperCase();

		try {
			const resposta = await recuperarAtivoSqlite(simbolo);
			return resposta;
		} catch (e) {
			console.warn(
				`Houve um erro na consulta à database de ${ticker}`,
				e,
			);
		}
	}

	useEffect(() => {
		let ativo = true;
		(async () => {
			const carteira = await carregarCarteiraSqlite();
			const movs = await carregarMovimentacoesSqlite();
			if (ativo) {
				console.log("Carteira\n", carteira);
				console.log("Movimentaçoes\n", movs);
			}
		})();
		return () => {
			ativo = false;
		};
	}, []);

	return (
		<>
			<View style={styles.container}>
				<Text style={styles.boxTitulo}>Edição de Ativos:</Text>
				<Text style={styles.boxText}>Ticker do Ativo:</Text>
				<TextInput
					value={ticker}
					onChangeText={setTicker}
					placeholder="Ticker do ativo"
					style={styles.boxTextInput}
					onBlur={buscaCotacao}
				/>
				<Text style={styles.boxText}>Quantidade:</Text>
				<TextInput
					value={quantidade}
					onChangeText={setQuantidade}
					keyboardType="numeric"
					placeholder="Quantidade do ativo"
					style={styles.boxTextInput}
				/>
				<Text style={styles.boxText}>Preço de compra:</Text>
				<TextInput
					value={precoAnterior}
					onChangeText={setPrecoAnterior}
					keyboardType="numeric"
					placeholder="Preço de compra do ativo"
					style={styles.boxTextInput}
				/>
				<Text style={styles.boxText}>Data da compra:</Text>
				<TextInput
					value={dataCompra}
					onChangeText={setDataCompra}
					placeholder="Data da compra do ativo"
					style={styles.boxTextInput}
				/>
				<View style={styles.containerBotoes}>
					<Botao title="Apagar" onPress={apagarAtivo} />
					<Botao
						title="Alterar"
						onPress={() => {
							atualizarAtivo();
						}}
					/>
					<Botao title="Limpar" onPress={limparTela} />
				</View>
			</View>
		</>
	);
};

const styles = StyleSheet.create({
	containerBotoes: {
		flexDirection: "row",
		paddingHorizontal: 20,
		gap: 10,
	},
	container: {
		flexDirection: "column",
		paddingHorizontal: 20,
		gap: 10,
		backgroundColor: "#fefefe",
		paddingVertical: 15,
		borderRadius: 15,
	},
	boxTextInput: {
		borderWidth: 1,
		width: 300,
		marginBottom: 15,
	},
	boxText: {
		width: 300,
		marginBottom: 15,
	},
	boxTitulo: {
		width: 300,
		marginVertical: 15,
		color: "blue",
		textAlign: "center",
		fontSize: 20,
		fontWeight: 500,
	},
});
