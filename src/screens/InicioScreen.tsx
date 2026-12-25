import { StyleSheet, Text, View } from "react-native";
import { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { CadAtivos } from "./CadAtivos";
import { EditAtivo } from "./EditAtivo";
import { ShowCarteira } from "./ShowCarteira";
import { Botao } from "../components/Botao";

type AbaAtiva = "carteira" | "cadastro" | "edicao" | "sobre";

export const InicioScreen = () => {
	// const db = await abrirBancoCarteira();
	// const navigation = useNavigation<any>();

	// const db: null = null;

	const [aba, setAba] = useState<AbaAtiva>("carteira");

	function renderConteudo() {
		switch (aba) {
			case "cadastro":
				return <CadAtivos />;

			case "sobre":
				return (
					<>
						<Text>Sobre</Text>
					</>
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
