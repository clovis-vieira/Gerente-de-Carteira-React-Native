import { StyleSheet, Text, View, Alert } from "react-native";
import {
	carregarCarteiraSqlite,
	carregarMovimentacoesSqlite,
	resetDatabase,
} from "@/db/sqlite";
import { Botao } from "@/components/Botao";
import { useEffect, useState } from "react";

export const Sobre = () => {
	async function resultados() {
		console.log("Carteira\n", await carregarCarteiraSqlite());
		console.log("Movimentaçoes\n", await carregarMovimentacoesSqlite());
	}
	const [modo, setModo] = useState(0);

	console.log(modo);

	async function reset() {
		await resetDatabase();
	}

	useEffect(() => {
		resultados();
	}, []);

	resultados();

	return (
		<View style={styles[modo].container}>
			<View style={styles[modo].containerBloco}>
				<View style={styles[modo].containerTexto}>
					<Text style={styles[modo].text}>Gerente de Carteira</Text>
					<Text style={styles[modo].text}>Versão 1.0.0</Text>
					<Text style={styles[modo].text}>© Caladansoft (2026)</Text>
				</View>
			</View>
			<View style={styles[modo].containerBotao}>
				<Botao
					title="Reset"
					onPress={async () => {
						await reset();
						Alert.alert("Database ressetada.");
					}}
				/>
				<Botao
					title="Modo"
					onPress={() => setModo(modo === 0 ? 1 : 0)}
				/>
			</View>
		</View>
	);
};

const styles = [
	StyleSheet.create({
		container: {
			flex: 1,
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			backgroundColor: "gray",
			width: "100%",
			// marginVertical: 15,
			// marginHorizontal: 15,
			// paddingHorizontal: 10,
			// paddingVertical: 10,
			// paddingLeft: 10,
			// paddingRight: 25,
		},
		containerBloco: {
			flex: 1,
			backgroundColor: "blue",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			width: "100%",
			// borderColor: "#ffffff",
			// borderWidth: 2,
			// borderRadius: 15,
		},
		containerTexto: {
			// flex: 1,
			backgroundColor: "blue",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			// width: "100%",
			borderColor: "#ffffff",
			borderWidth: 2,
			borderRadius: 15,
			boxShadow: [
				{
					offsetX: -10,
					offsetY: -16,
					blurRadius: 12,
					spreadDistance: 25,
					color: "rgba(0, 0, 0, 0.12)",
				},
				{
					offsetX: 10,
					offsetY: 12,
					blurRadius: 4,
					inset: true,
					color: "rgba(255, 255, 255, 0.4)",
				},
			],
			padding: 15,
		},
		containerBotao: {
			flex: 0.05,
			flexDirection: "row",
			gap: 7,
			width: "100%",
			backgroundColor: "gray",
			paddingVertical: 15,
			marginVertical: 15,
			paddingLeft: 25,
			paddingRight: 25,
		},
		text: {
			fontStyle: "normal",
			fontFamily: "Roboto",
			color: "#ffffff",
			fontSize: 25,
		},
	}),
	StyleSheet.create({
		container: {
			flex: 1,
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			backgroundColor: "darkblue",
			width: "100%",
			// marginVertical: 15,
			// marginHorizontal: 15,
			// paddingHorizontal: 10,
			// paddingVertical: 10,
			// paddingLeft: 10,
			// paddingRight: 25,
		},
		containerBloco: {
			flex: 1,
			backgroundColor: "gray",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			width: "100%",
			// borderColor: "#ffffff",
			// borderWidth: 2,
			// borderRadius: 15,
		},
		containerTexto: {
			// flex: 1,
			backgroundColor: "gray",
			flexDirection: "column",
			justifyContent: "center",
			alignItems: "center",
			// width: "100%",
			borderColor: "#ffffff",
			borderWidth: 2,
			borderRadius: 15,
			boxShadow: [
				{
					offsetX: -10,
					offsetY: -16,
					blurRadius: 12,
					spreadDistance: 25,
					color: "rgba(0, 0, 0, 0.12)",
				},
				{
					offsetX: 10,
					offsetY: 12,
					blurRadius: 4,
					inset: true,
					color: "rgba(255, 255, 255, 0.4)",
				},
			],
			padding: 15,
		},
		containerBotao: {
			flex: 0.05,
			flexDirection: "row",
			gap: 7,
			width: "100%",
			backgroundColor: "gray",
			paddingVertical: 15,
			marginVertical: 15,
			paddingLeft: 25,
			paddingRight: 25,
		},
		text: {
			fontStyle: "normal",
			fontFamily: "Roboto",
			color: "yellow",
			fontSize: 25,
		},
	}),
];
