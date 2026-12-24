import { useEffect, useState, type ReactNode } from "react";
import { StatusBar } from "expo-status-bar";
import { Button, Text, ScrollView } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Card from "@/components/Card";
import { styles } from "./styles";
import { carregarCarteiraDoBanco, type Carteira } from "@/engine/carteira";

export default function Index() {
	const [carteiraDb, setCarteiraDb] = useState<Carteira>({});
	const [carregandoDb, setCarregandoDb] = useState(true);
	const navigation = useNavigation<any>();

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

	function poeCard(ticker: string): ReactNode {
		const pos = carteiraDb[ticker];
		if (!pos) return null;

		return (
			<Card
				key={ticker}
				id={pos.id ?? 0}
				numero={pos.quantidade}
				ticker={ticker}
				quantidade={pos.quantidade}
			/>
		);
	}

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
				<StatusBar animated={true} />
				<Text style={styles.text}>Ativos:</Text>
				{carregandoDb ? (
					<Text style={styles.text}>Carregando carteira...</Text>
				) : (
					<ScrollView>
						{Object.keys(carteiraDb).map(poeCard)}
					</ScrollView>
				)}
				<Button
					title="Retornar"
					onPress={() => navigation.navigate("Inicio")}
				/>
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
