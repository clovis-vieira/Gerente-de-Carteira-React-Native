import { StyleSheet, Text, TextInput, Button } from "react-native";
import { SafeAreaView, SafeAreaProvider } from "react-native-safe-area-context";
import { useState } from "react";
import {
	salvarCarteiraSqlite,
	type PosicaoAtivo,
	abrirBancoCarteira,
	carregarCarteiraSqlite,
} from "./engine/sqlite";
import { useNavigation } from "@react-navigation/native";

const CadAtivos = () => {
	const navigation = useNavigation<any>();
	const [ticker, setTicker] = useState("");
	const [quantidade, setQuantidade] = useState("");
	async function cadastraAtivo() {
		const db = await abrirBancoCarteira();

		const posicaoAtivo: PosicaoAtivo = {
			quantidade: Number(quantidade),
			precoAnterior: 0,
			precoAtual: 0,
		};

		await db.runAsync("DELETE FROM posicoes WHERE ticker = ?", ["ABCB4"]);

		salvarCarteiraSqlite(db, { [ticker]: posicaoAtivo });
		const carteira = await carregarCarteiraSqlite(db);
		console.log("Carteira SQLite:", JSON.stringify(carteira, null, 2));
	}

	return (
		<SafeAreaProvider>
			<SafeAreaView>
				<Text>Cadastro de Ativos:</Text>
				<Text>Ticker do Ativo:</Text>
				<TextInput
					value={ticker}
					onChangeText={setTicker}
					placeholder="Ticker do ativo"
				/>
				<Text>Quantodade:</Text>
				<TextInput
					value={quantidade}
					onChangeText={setQuantidade}
					keyboardType="numeric"
					placeholder="Quantidade do ativo"
				/>
				<Button title="Submeter" onPress={cadastraAtivo} />
				<Button
					title="Retornar"
					onPress={() => {
						navigation.navigate("Home");
					}}
				/>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

export default CadAtivos;

const styles = StyleSheet.create({});
