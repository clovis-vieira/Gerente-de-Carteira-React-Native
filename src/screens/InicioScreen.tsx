import { StyleSheet, Text, View } from "react-native";
import { useState, useEffect } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { CadAtivos } from "./CadAtivos";
import { EditAtivo } from "./EditAtivo";
import { ShowCarteira } from "./ShowCarteira";
import { Botao } from "@/components/Botao";
import {
	recuperarAtivoSqlite,
	abrirBancoCarteira,
	PosicaoAtivo,
} from "@/db/sqlite";

type AbaAtiva = "carteira" | "cadastro" | "edicao" | "sobre";

export const InicioScreen = () => {
	// const db = await abrirBancoCarteira();
	// const navigation = useNavigation<any>();

	// const db: null = null;

	const [petr4Info, setPetr4Info] = useState<PosicaoAtivo | null>(null);
	const [aba, setAba] = useState<AbaAtiva>("carteira");

	useEffect(() => {
		if (aba !== "sobre") return;

		let ativo = true;

		(async () => {
			try {
				const db = await abrirBancoCarteira();
				const dados = await recuperarAtivoSqlite(db, "PETR4");
				if (ativo) setPetr4Info(dados);
			} catch (err) {
				console.warn("Erro ao recuperar PETR4:", err);
			}
		})();
	}, [aba]);

	function renderConteudo() {
		switch (aba) {
			case "cadastro":
				return <CadAtivos />;

			case "sobre":
				return (
					<View>
						<Text>
							PETR4 qtd:{" "}
							{petr4Info?.precoAtual ?? "carregando..."}
						</Text>
					</View>
				);
			// <About />;
			case "carteira":
				return <ShowCarteira />;

			case "edicao":
				return <EditAtivo />;
			// <App />;
			default:
				return (
					<>
						<Text>Outro Teste</Text>{" "}
					</>
				);
		}
	}

	return (
		<SafeAreaProvider>
			<SafeAreaView style={styles.containerGlobal}>
				<View style={styles.container}>{renderConteudo()}</View>
				<View style={styles.containerBotoes}>
					<Botao
						title="Inclusão de Ativos"
						onPress={() => {
							setAba("cadastro");
						}}
					/>
					<Botao
						title="Exibição de Ativos"
						onPress={() => {
							setAba("carteira");
						}}
					/>
					<Botao
						title="Edição de Ativos"
						onPress={() => {
							setAba("edicao");
						}}
					/>
					<Botao
						title="Sobre"
						onPress={() => {
							setAba("sobre");
						}}
					/>
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 0.9,
		alignItems: "center",
		justifyContent: "center",
		flexDirection: "column",
	},
	containerGlobal: {
		flex: 1,
		flexDirection: "column",
	},
	containerBotoes: {
		height: 50,
		flex: 0.1,
		flexDirection: "row",
		gap: 6,
		paddingHorizontal: 10,
		paddingVertical: 8,
	},
});
