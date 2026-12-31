import { useEffect, useState, type ReactNode } from "react";
import { ThemeProvider, useTheme } from "@/theme/ThemeContext";
// import { StatusBar } from "expo-status-bar";
import {
	Text,
	ScrollView,
	View,
	StyleSheet,
	useColorScheme,

	// useWindowDimensions,
	// Dimensions,
} from "react-native";
import { Card } from "@/components/Card";
import { CardSoma } from "@/components/CardSoma";
import {
	abrirBancoCarteira,
	carregarCarteiraSqlite,
	type Carteira,
} from "@/db/sqlite";

export function ShowCarteira() {
	const [carteiraDb, setCarteiraDb] = useState<Carteira>({});
	const [carregandoDb, setCarregandoDb] = useState(true);

	const colorScheme = useColorScheme();

	useEffect(() => {
		let ativo = true;

		(async () => {
			try {
				const db = await abrirBancoCarteira();
				const dados = await carregarCarteiraSqlite(db);
				if (ativo) setCarteiraDb(dados);
			} finally {
				if (ativo) setCarregandoDb(false);
			}
		})();

		return () => {
			ativo = false;
		};
	}, []);

	function poeCard(ticker: string): ReactNode {
		const pos = carteiraDb[ticker];
		if (!pos) return null;

		return (
			<Card
				key={ticker}
				id={pos.id ?? 0}
				precoAnterior={pos.precoAnterior}
				ticker={ticker}
				quantidade={pos.quantidade}
			/>
		);
	}

	return (
		<>
			<View style={styles.container}>
				{/* <StatusBar animated={true} /> */}
				<Text style={styles.text}>Ativos: {colorScheme}</Text>
				{carregandoDb ? (
					<Text style={styles.text}>Carregando carteira...</Text>
				) : (
					<View style={styles.containerInterno}>
						<CardSoma versaoRecarga={0} carteira={carteiraDb} />
						<ScrollView
							style={styles.scroll}
							contentContainerStyle={styles.scrollContent}
						>
							{Object.keys(carteiraDb).map(poeCard)}
						</ScrollView>
					</View>
				)}
			</View>
		</>
	);
}

// const styles = StyleSheet.create({
// 	scroll: {
// 		width: "100%",
// 		flex: 1,
// 		marginHorizontal: 0,
// 	},
// 	scrollContent: {},
// 	container: {
// 		flex: 1,
// 		backgroundColor: "#abc0ff",
// 		alignItems: "stretch",
// 		// justifyContent: "flex-start",
// 		marginHorizontal: 10,
// 		paddingHorizontal: 10,
// 		// marginLeft: 10,
// 		// marginRight: 10,
// 		paddingTop: 10,
// 		borderRadius: 25,
// 		gap: 10,
// 		// paddingLeft: 20,
// 		// marginLeft: 10,
// 	},
// 	containerInterno: {
// 		flex: 1,
// 		// backgroundColor: "#abc0ff",
// 		alignItems: "stretch",
// 		gap: 10,
// 		// marginRight: 10,
// 		// paddingRight: 10,
// 		width: "100%",
// 	},
// 	text: {
// 		fontSize: 20,
// 		color: "#fff",
// 		fontWeight: "bold",
// 		textAlign: "center",
// 		alignSelf: "stretch",
// 		marginBottom: 6,
// 	},
// });

const styles = StyleSheet.create({
	scroll: {
		width: "100%",
		flex: 1,
	},
	scrollContent: {
		paddingBottom: 12,
	},
	container: {
		flex: 1,
		backgroundColor: "#abc0ff",
		alignItems: "stretch",
		paddingTop: 10,
		paddingHorizontal: 12,
		borderRadius: 25,
		gap: 10,
	},
	containerInterno: {
		flex: 1,
		width: "100%",
		alignItems: "stretch",
		gap: 10,
	},
	text: {
		fontSize: 20,
		color: "#fff",
		fontWeight: "bold",
		textAlign: "center",
		alignSelf: "stretch",
		marginBottom: 4,
	},
});
