import { StyleSheet, Text, View } from "react-native";
import {
	carregarCarteiraSqlite,
	carregarMovimentacoesSqlite,
	abrirBancoCarteira,
	resetDatabase,
} from "@/db/sqlite";
import { Botao } from "@/components/Botao";

export const Sobre = () => {
	async function resultados() {
		const db = await abrirBancoCarteira();
		console.log("Carteira\n", await carregarCarteiraSqlite(db));
		console.log("Movimentaçoes\n", await carregarMovimentacoesSqlite(db));
	}

	async function reset() {
		await resetDatabase();
	}

	resultados();

	return (
		<View>
			<View style={styles.container}>
				<View style={styles.containerBloco}>
					<Text>first</Text>
				</View>
				<View style={styles.containerBotao}>
					<Botao title="Reset" onPress={reset} />
				</View>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		minWidth: 400,
		backgroundColor: "gray",
		marginVertical: 15,
		marginHorizontal: 15,
		paddingHorizontal: 10,
	},
	containerBloco: {
		flex: 0.95,
		backgroundColor: "gray",
	},
	containerBotao: {
		flex: 0.05,
		backgroundColor: "gray",
	},
});
