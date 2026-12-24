import { Fragment, ReactNode, useState, useEffect } from "react";

import { StatusBar, StatusBarStyle } from "expo-status-bar";
import { Button, Text, View, TextInput, ScrollView } from "react-native";
import { styles } from "./styles";
import Card from "#components/Card.js";
import { carteira } from "engine/carteira";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";

import { abrirBancoCarteira } from "@/engine/sqlite";

import * as SQLite from "expo-sqlite";

import { seedCarteiraSeVazia, type Carteira } from "@/db/carteiraDB";

export default function Index() {
	function poeCard(ticker: string): ReactNode {
		return (
			<Card
				key={carteira[ticker].id}
				id={carteira[ticker].id}
				numero={carteira[ticker].quantidade}
				ticker={ticker}
				quantidade={carteira[ticker].quantidade}
			/>
		);
	}

	const [carteiraDb, setCarteiraDb] = useState<Carteira>({});
	const [carregandoDb, setCarregandoDb] = useState(true);
	const navigation = useNavigation<any>();

	// const STYLES = [
	// 	"default",
	// 	"auto",
	// 	"dark-content",
	// 	"light-content",
	// ] as const;

	// const TRANSITIONS = ["fade", "slide", "none"] as const;

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.container}>
				<StatusBar animated={true} />
				<Text style={styles.text}>Ativos:</Text>
				<ScrollView>{Object.keys(carteira).map(poeCard)}</ScrollView>
				<Button
					title="Retornar"
					onPress={() => {
						navigation.navigate("Inicio");
					}}
				></Button>
				<StatusBar />
			</SafeAreaView>
		</SafeAreaProvider>
	);
}
