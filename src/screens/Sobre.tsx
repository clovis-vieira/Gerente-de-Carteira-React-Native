import { StyleSheet, Text, View, Alert } from "react-native";
import {
	carregarCarteiraSqlite,
	carregarMovimentacoesSqlite,
	resetDatabase,
} from "@/db/sqlite";
import { Botao } from "@/components/Botao";
import { useEffect } from "react";

export const Sobre = () => {
	async function resultados() {
		console.log("Carteira\n", await carregarCarteiraSqlite());
		console.log("Movimentaçoes\n", await carregarMovimentacoesSqlite());
	}

	async function reset() {
		await resetDatabase();
	}

	useEffect(() => {
		resultados();
	}, []);

	// resultados();

	return (
		<View style={{ flex: 1 }}>
			<View style={styles.container}>
				<View style={styles.containerBloco}>
					<Text>first</Text>
				</View>
				<View style={styles.containerBotao}>
					<Botao
						title="Reset"
						onPress={async () => {
							await reset();
							Alert.alert("Database ressetada.");
						}}
					/>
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
