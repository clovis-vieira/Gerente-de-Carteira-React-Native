import { View, Text, Button } from "react-native";
import { useRouter } from "expo-router";
import React from "react";
import { styles } from "./Styles";
import { carteira as karteira } from "@/engine/carteira";
import { useNavigation } from "@react-navigation/native";

import App_ from "@/app/Home/App";

type Props = {};

import { useEffect, useState } from "react";
import {
	seedCarteiraSeVazia,
	type Carteira,
	type PosicaoAtivo,
	carregarCarteiraDoDbTeste,
	upsertPosicaoNoDb,
	updatePosicaoNoDb,
	carregarCarteiraDoDb,
} from "@/db/carteiraDB";

function App() {
	const navigation = useNavigation<any>();
	const [carteira, setCarteira] = useState<Carteira>({});
	const [carregandoDb, setCarregandoDb] = useState(true);
	const router = useRouter();

	useEffect(() => {
		let ativo = true;

		async function iniciar() {
			try {
				const dados = await seedCarteiraSeVazia({
					PETR4: {
						quantidade: 2000,
						precoAnterior: 0,
						precoAtual: 0,
					},
				});
				if (ativo) {
					setCarteira(dados);
				}
			} finally {
				if (ativo) {
					setCarregandoDb(false);
					console.log(carteira);
				}
			}
		}

		iniciar();

		return () => {
			ativo = false;
		};
	}, []);

	useEffect(() => {
		async function teste() {
			const posicaoAtivo: PosicaoAtivo = {
				quantidade: 2000,
				precoAnterior: 42,
				precoAtual: 41,
			};
			// updatePosicaoNoDb("PETR4", posicaoAtivo);

			const resposta = await carregarCarteiraDoDbTeste();
			console.log(resposta, typeof resposta);
			// return <Text>{resposta}</Text>;
			carregarCarteiraDoDb();
		}
		teste();
		// for (let ativo in karteira) {
		// 	const ticker: string = ativo;
		// 	const posicao: PosicaoAtivo = {
		// 		quantidade: karteira[ativo].quantidade,
		// 		precoAnterior: karteira[ativo].precoAnterior,
		// 		precoAtual: karteira[ativo].precoAtual,
		// 	};
		// upsertPosicaoNoDb(ticker, posicao);
		// console.log(karteira[ativo]);
		// }
	}, []);
	// console.log(carteira);

	if (carregandoDb) {
		return <Text>Carregando carteira...</Text>;
	}

	return (
		<>
			<View style={styles.container}>
				<Text>App</Text>
				<Text>Teste</Text>
				<Button
					title="Aperte Aqui"
					onPress={() => navigation.navigate("Index")}
				/>
			</View>
		</>
	);
}

export default App;
