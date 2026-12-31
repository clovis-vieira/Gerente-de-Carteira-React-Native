import { useMemo } from "react";
import { Alert, StyleSheet, Text, View } from "react-native";
import {
	carregarCarteiraSqlite,
	carregarMovimentacoesSqlite,
	resetDatabase,
} from "@/db/sqlite";
import { Botao } from "@/components/Botao";
import { useTheme } from "@/theme/ThemeContext";
import type { AppTheme } from "@/theme/theme";

export const Sobre = () => {
	const { mode, theme, toggleTheme } = useTheme();
	const styles = useMemo(() => createStyles(theme), [theme]);

	async function reset() {
		await resetDatabase();
	}

	return (
		<View style={styles.container}>
			<View style={styles.containerBloco}>
				<View style={styles.containerTexto}>
					<Text style={styles.text}>Gerente de Carteira</Text>
					<Text style={styles.text}>Versão 1.0.0</Text>
					<Text style={styles.text}>© Caladansoft (2026)</Text>
				</View>
			</View>
			<View style={styles.containerBotao}>
				<Botao
					title="Reset"
					onPress={async () => {
						await reset();
						Alert.alert("Database ressetada.");
					}}
				/>
				<Botao
					title={mode === "dark" ? "Modo Claro" : "Modo Escuro"}
					onPress={toggleTheme}
				/>
			</View>
			<View style={styles.containerBotao}>
				<Botao
					title="Debug"
					onPress={async () => {
						const carteira = await carregarCarteiraSqlite();
						const movimentacoes =
							await carregarMovimentacoesSqlite();
						console.log(carteira);
						console.log(movimentacoes);
						Alert.alert("Veja o log.");
					}}
				/>
				<Botao
					title="Nada"
					onPress={() => Alert.alert("Este botão não faz nada")}
				/>
			</View>
		</View>
	);
};

const createStyles = (theme: AppTheme) =>
	StyleSheet.create({
		container: {
			flex: 1,
			justifyContent: "center",
			alignItems: "center",
			backgroundColor: theme.colors.background,
			width: "100%",
		},
		containerBloco: {
			flex: 1,
			backgroundColor: theme.colors.surface,
			justifyContent: "center",
			alignItems: "center",
			width: "100%",
		},
		containerTexto: {
			backgroundColor: theme.colors.card,
			justifyContent: "center",
			alignItems: "center",
			borderColor: theme.colors.border,
			borderWidth: 2,
			borderRadius: 15,
			padding: 15,
		},
		containerBotao: {
			flexDirection: "row",
			gap: 7,
			width: "100%",
			backgroundColor: theme.colors.surface,
			paddingVertical: 15,
			paddingHorizontal: 25,
		},
		text: {
			fontFamily: "Roboto",
			color: theme.colors.text,
			fontSize: 25,
		},
	});
