import { useMemo, useState } from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { ThemeProvider, useTheme } from "@/theme/ThemeContext";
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

const InicioConteudo = () => {
	const [aba, setAba] = useState<AbaAtiva>("carteira");
	const [versao, setVersao] = useState(0);
	const { theme } = useTheme();

	const styles = useMemo(
		() =>
			StyleSheet.create({
				container: {
					flex: 1,
					width: "100%",
					marginTop: 10,
					borderRadius: 25,
					overflow: "hidden",
					backgroundColor: theme.colors.surface,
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
				containerGlobal: {
					flex: 1,
					flexDirection: "column",
					width: Dimensions.get("window").width * 0.9,
					alignSelf: "center",
					backgroundColor: theme.colors.background,
				},
			}),
		[theme],
	);

	function renderConteudo() {
		switch (aba) {
			case "compra":
				return <MovimentaAtivos tipoOperacao="C" />;
			case "venda":
				return <MovimentaAtivos tipoOperacao="V" />;
			case "sobre":
				return <Sobre />;
			case "atualizar":
			case "carteira":
				return <ShowCarteira key={versao} />;
			case "edicao":
				return <EditAtivo />;
			default:
				return (
					<Text style={{ color: theme.colors.text }}>
						Outro Teste
					</Text>
				);
		}
	}

	return (
		<SafeAreaView style={styles.containerGlobal}>
			<View style={styles.container}>{renderConteudo()}</View>
			<View style={styles.caixaBotoes}>
				<View style={styles.containerBotoes}>
					<View style={{ flex: 1 }}>
						<Botao
							title="Exibir"
							onPress={() => setAba("carteira")}
						/>
					</View>
					<View style={{ flex: 1 }}>
						<Botao
							title="Compra"
							onPress={() => setAba("compra")}
						/>
					</View>
					<View style={{ flex: 1 }}>
						<Botao title="Venda" onPress={() => setAba("venda")} />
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
							onPress={() => setAba("edicao")}
						/>
					</View>
					<View style={{ flex: 1 }}>
						<Botao title="Sobre" onPress={() => setAba("sobre")} />
					</View>
				</View>
			</View>
		</SafeAreaView>
	);
};

export const InicioScreen = () => (
	<SafeAreaProvider>
		<ThemeProvider>
			<InicioConteudo />
		</ThemeProvider>
	</SafeAreaProvider>
);
