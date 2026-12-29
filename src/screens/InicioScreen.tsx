import { StyleSheet, Text, View, Dimensions } from "react-native";
import { useState } from "react";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { EditAtivo } from "./EditAtivo";
import { ShowCarteira } from "./ShowCarteira";
import { MovimentaAtivos } from "./MovimentaAtivos";
import { Sobre } from "./Sobre";
import { Botao } from "@/components/Botao";
import { atualizarCarteira } from "@/engine/carteira";

type AbaAtiva =
	| "carteira"
	| "compra"
	| "venda"
	| "sobre"
	| "edicao"
	| "atualizar";

export const InicioScreen = () => {
	const [aba, setAba] = useState<AbaAtiva>("carteira");
	const [versao, setVersao] = useState(0);

	function renderConteudo() {
		switch (aba) {
			case "compra":
				return <MovimentaAtivos tipoOperacao="C" />;

			case "venda":
				return <MovimentaAtivos tipoOperacao="V" />;

			case "sobre":
				return <Sobre />;
			// (
			// <View>
			// 	<Text>Sobre...</Text>
			// </View>
			// );
			// <About />;
			case "atualizar":
				return <ShowCarteira key={versao} />;

			case "carteira":
				return <ShowCarteira key={versao} />;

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
				<View style={styles.caixaBotoes}>
					<View style={styles.containerBotoes}>
						<View style={{ flex: 1 }}>
							<Botao
								title="Exibir"
								onPress={() => {
									setAba("carteira");
								}}
							/>
						</View>
						<View style={{ flex: 1 }}>
							<Botao
								title="Compra"
								onPress={() => {
									setAba("compra");
								}}
							/>
						</View>
						<View style={{ flex: 1 }}>
							<Botao
								title="Venda"
								onPress={() => {
									setAba("venda");
								}}
							/>
						</View>
					</View>
					<View style={styles.containerBotoes}>
						<View style={{ flex: 1 }}>
							<Botao
								title="Atualizar"
								onPress={async () => {
									await atualizarCarteira();
									setVersao((v) => v + 1);
									setAba("carteira");
								}}
							/>
						</View>
						<View style={{ flex: 1 }}>
							<Botao
								title="Alteração"
								onPress={() => {
									setAba("edicao");
								}}
							/>
						</View>
						<View style={{ flex: 1 }}>
							<Botao
								title="Sobre"
								onPress={() => {
									setAba("sobre");
								}}
							/>
						</View>
					</View>
				</View>
			</SafeAreaView>
		</SafeAreaProvider>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		width: "100%",
		marginTop: 10,
		borderRadius: 25,
		overflow: "hidden",
	},
	caixaBotoes: {
		flexDirection: "column",
		gap: 6,
		paddingVertical: 8,
		paddingHorizontal: 6,
		width: "100%",
	},
	containerBotoes: {
		flexDirection: "row",
		gap: 6,
		width: "100%",
	},

	// container: {
	// 	flex: 1,
	// 	alignItems: "center",
	// 	justifyContent: "center",
	// 	flexDirection: "column",
	// 	marginTop: 10,
	// 	borderRadius: 25,
	// },
	containerGlobal: {
		flex: 1,
		flexDirection: "column",
		width: Dimensions.get("window").width * 0.9,
		// height: Dimensions.get("window").height * 1.0,
		alignSelf: "center",
	},
	// containerBotoes: {
	// 	flex: 1,
	// 	flexDirection: "row",
	// 	gap: 5,
	// 	paddingHorizontal: 10,
	// 	paddingVertical: 10,
	// 	bottom: 0,
	// 	// height: 15,
	// 	// borderWidth: 2,
	// 	justifyContent: "space-between",
	// 	// minHeight: 30,
	// },
	// caixaBotoes: {
	// 	// flex: 0.1,
	// 	flexShrink: 0,
	// 	flexDirection: "column",
	// 	paddingTop: 10,
	// 	marginTop: 10,
	// 	marginBlock: 10,
	// 	marginBottom: 10,
	// 	gap: 3,
	// 	// borderWidth: 2,
	// 	justifyContent: "center",
	// },
});
