import { useEffect, useState, type ReactNode } from "react";
import { StatusBar } from "expo-status-bar";
import { Text, ScrollView, View, StyleSheet } from "react-native";
import Card from "@/components/Card";
import { CardSoma } from "@/components/CardSoma";
import { carregarCarteiraDoBanco, type Carteira } from "@/engine/carteira";

export function ShowCarteira() {
	const [carteiraDb, setCarteiraDb] = useState<Carteira>({});
	const [carregandoDb, setCarregandoDb] = useState(true);

	useEffect(() => {
		let ativo = true;

		(async () => {
			try {
				const dados = await carregarCarteiraDoBanco();
				if (ativo) setCarteiraDb(dados);
			} finally {
				if (ativo) setCarregandoDb(false);
			}
		})();

		return () => {
			ativo = false;
		};
	}, []);

	console.log(carteiraDb);

	function poeCard(ticker: string): ReactNode {
		const pos = carteiraDb[ticker];
		if (!pos) return null;

		return (
			<Card
				key={ticker}
				id={pos.id ?? 0}
				numero={pos.precoAnterior}
				ticker={ticker}
				quantidade={pos.quantidade}
			/>
		);
	}

	return (
		<>
			<View style={styles.container}>
				<StatusBar animated={true} />
				<Text style={styles.text}>Ativos:</Text>
				{carregandoDb ? (
					<Text style={styles.text}>Carregando carteira...</Text>
				) : (
					<>
						<CardSoma versaoRecarga={0} carteira={carteiraDb} />
						<ScrollView>
							{Object.keys(carteiraDb).map(poeCard)}
						</ScrollView>
					</>
				)}
			</View>
		</>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#abc0ff",
		alignItems: "center",
		justifyContent: "center",
	},
	text: {
		fontSize: 20,
		color: "#fff",
		fontWeight: "bold",
	},
	textp: {
		fontSize: 25,
		color: "#fff",
	},
});
