import { StyleSheet, Text, TextInput, View } from "react-native";
import { useState } from "react";
import {
	salvarCarteiraSqlite,
	type PosicaoAtivo,
	abrirBancoCarteira,
	carregarCarteiraSqlite,
} from "../db/sqlite";
import { Botao } from "../components/Botao";

export const CadAtivos = () => {
	const [ticker, setTicker] = useState("");
	const [quantidade, setQuantidade] = useState("");
	const [preco, setPreco] = useState("");
	const [dataCompra, setDataCompra] = useState("");

	function limparTela() {
		setQuantidade("");
		setTicker("");
	}

	async function cadastraAtivo() {
		const db = await abrirBancoCarteira();

		const posicaoAtivo: PosicaoAtivo = {
			quantidade: Number(quantidade),
			precoAnterior: Number(preco),
			precoAtual: 0,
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
					value={ticker}
					onChangeText={setTicker}
					placeholder="Ticker do ativo"
					style={styles.boxTextInput}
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
					value={preco}
					onChangeText={setPreco}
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
