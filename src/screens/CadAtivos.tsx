import { StyleSheet, Text, TextInput, View } from "react-native";
import { useState, useEffect } from "react";
import {
	salvarCarteiraSqlite,
	type PosicaoAtivo,
	abrirBancoCarteira,
	carregarCarteiraSqlite,
} from "@/db/sqlite";
import { consulta } from "@/engine/consulta";
import { Botao } from "@/components/Botao";

export const CadAtivos = () => {
	const [ticker, setTicker] = useState("");
	const [quantidade, setQuantidade] = useState("");
	const [preco, setPreco] = useState("");
	const [precoAnterior, setPrecoAnterior] = useState("");
	const [dataCompra, setDataCompra] = useState("");

	async function buscaCotacao() {
		const simbolo = String(ticker.toUpperCase().trim());
		if (simbolo.length < 5) return;
		setTicker(simbolo);
		try {
			const resposta = await consulta(simbolo);
			if (Number.isFinite(resposta.valor) && resposta.valor > 0)
				setPreco(String(resposta.valor));
		} catch (e) {
			console.warn(`Houve um erro na consulta ao ativo ${simbolo}`, e);
		}
	}

	function limparTela() {
		setQuantidade("");
		setTicker("");
	}

	// useEffect(() => {
	// 	const simbolo = ticker.trim().toUpperCase();
	// 	if (simbolo.length < 4) return;

	// 	let ativo = true;
	// 	async function interna() {
	// 		try {
	// 			const resposta = await consulta(simbolo);
	// 			if (!ativo) return;
	// 			if (resposta.valor > 0 && Number.isFinite(resposta.valor)) {
	// 				setPreco(String(resposta.valor));
	// 			}
	// 		} catch (e) {
	// 			if (ativo) {
	// 				console.warn(`Falha ao consultar ${simbolo}:`, e);
	// 			}
	// 		}
	// 	}
	// 	interna();
	// 	return () => {
	// 		ativo = false;
	// 	};
	// }, [ticker]);

	async function cadastraAtivo() {
		const db = await abrirBancoCarteira();

		const posicaoAtivo: PosicaoAtivo = {
			quantidade: Number(quantidade),
			precoAtual: Number(preco),
			precoAnterior: Number(precoAnterior),
		};

		// await db.runAsync("DELETE FROM posicoes WHERE ticker = ?", ["ABCB4"]);

		salvarCarteiraSqlite(db, { [ticker]: posicaoAtivo });
		const carteira = await carregarCarteiraSqlite(db);
		console.log("Carteira SQLite:", JSON.stringify(carteira, null, 2));
		limparTela();
	}

	return (
		<>
			<View style={styles.container}>
				<Text style={styles.boxTitulo}>Cadastro de Ativos:</Text>
				<Text style={styles.boxText}>Ticker do Ativo:</Text>
				<TextInput
					value={ticker.trim().toUpperCase()}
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
					onBlur={() => {
						if (
							Number(precoAnterior) > 0 &&
							Number.isFinite(precoAnterior)
						)
							setPrecoAnterior(preco);
					}}
					keyboardType="numeric"
					placeholder="Preço atual do ativo"
					style={styles.boxTextInput}
				/>
				<Text style={styles.boxText}>Preço Atual:</Text>
				<TextInput
					value={preco}
					onBlur={() => {
						if (Number(preco) > 0 && Number.isFinite(preco))
							setPrecoAnterior(preco);
					}}
					keyboardType="numeric"
					placeholder="Preço de compra do ativo"
					editable={false}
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
					<Botao title="Submeter" onPress={cadastraAtivo} />
					<Botao title="Retornar" onPress={limparTela} />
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
		marginBottom: 10,
	},
	boxText: {
		width: 300,
		marginBottom: 0,
		marginTop: 0,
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
