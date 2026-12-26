import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import {
	abrirBancoCarteira,
	carregarCarteiraSqlite,
	type Carteira,
} from "@/db/sqlite";

type CardSomaProps = {
	carteira?: Carteira;
	versaoRecarga?: number;
	onPress?: () => void;
};

type TotaisCarteira = {
	anterior: number;
	atual: number;
	variacaoValor: number;
	variacaoPct: number;
	textoVariacao: string;
};

const TOTAIS_VAZIOS: TotaisCarteira = {
	anterior: 0,
	atual: 0,
	variacaoValor: 0,
	variacaoPct: 0,
	textoVariacao: "R$ 0,00 (0,00%)",
};

function formataValor(valor: number): string {
	return new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL",
	}).format(valor);
}

function obterCorSinal(
	valorAtual: number,
	valorAntigo: number,
): "green" | "red" | "blue" {
	if (valorAtual > valorAntigo) return "green";
	if (valorAtual < valorAntigo) return "red";
	return "blue";
}

function IconeSinal({ cor }: { cor: "green" | "red" | "blue" }) {
	if (cor === "green") {
		return (
			<Entypo
				name="arrow-with-circle-up"
				size={50}
				color="white"
				style={{ paddingLeft: 10 }}
			/>
		);
	}
	if (cor === "red") {
		return (
			<Entypo
				name="arrow-with-circle-down"
				size={50}
				color="white"
				style={{ paddingLeft: 10 }}
			/>
		);
	}
	return (
		<AntDesign
			name="minus-circle"
			size={50}
			color="white"
			style={{ paddingLeft: 10 }}
		/>
	);
}

function somarCarteira(carteira: Carteira): TotaisCarteira {
	let anterior = 0;
	let atual = 0;

	for (const pos of Object.values(carteira)) {
		const qtd = Number(pos.quantidade) || 0;
		const pAnt = Number(pos.precoAnterior) || 0;
		const pAtual = Number(pos.precoAtual) || 0;

		anterior += qtd * pAnt;
		atual += qtd * pAtual;
	}

	const variacaoValor = atual - anterior;
	const variacaoPct = anterior > 0 ? (variacaoValor / anterior) * 100 : 0;
	const sinalVar = variacaoValor > 0 ? "+" : "";
	const textoVariacao = `${sinalVar}${formataValor(variacaoValor)} (${sinalVar}${variacaoPct.toFixed(2)}%)`;

	return { anterior, atual, variacaoValor, variacaoPct, textoVariacao };
}

export const CardSoma = ({
	carteira,
	versaoRecarga,
	onPress,
}: CardSomaProps) => {
	const [totaisDb, setTotaisDb] = useState<TotaisCarteira>(TOTAIS_VAZIOS);

	useEffect(() => {
		if (carteira) return;

		let ativo = true;

		(async () => {
			try {
				const db = await abrirBancoCarteira();
				const dados = await carregarCarteiraSqlite(db);
				if (ativo) {
					setTotaisDb(somarCarteira(dados));
				}
			} catch (err) {
				console.warn("Erro ao calcular resumo da carteira:", err);
			}
		})();

		return () => {
			ativo = false;
		};
	}, [carteira, versaoRecarga]);

	const totais = carteira ? somarCarteira(carteira) : totaisDb;
	const cor = obterCorSinal(totais.atual, totais.anterior);

	return (
		<TouchableOpacity
			style={[styles.containerCard, { backgroundColor: cor }]}
			onPress={onPress}
		>
			<IconeSinal cor={cor} />
			<View style={styles.containervitem}>
				<Text style={styles.fonteTitulo}>Resumo da Carteira</Text>
				<View style={styles.containerh}>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Montante Atual</Text>
						<Text style={styles.fonte}>
							{formataValor(totais.atual)}
						</Text>
					</View>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Montante Anterior</Text>
						<Text style={styles.fonte}>
							{formataValor(totais.anterior)}
						</Text>
					</View>
				</View>
				<View style={styles.containervitem}>
					<Text style={styles.fonte}>Variação</Text>
					<Text style={styles.fonte}>{totais.textoVariacao}</Text>
				</View>
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	containerh: {
		flexDirection: "row",
		flexWrap: "wrap",
		alignItems: "center",
		gap: 8,
	},
	containerCard: {
		flexDirection: "row",
		borderStyle: "solid",
		borderColor: "black",
		borderRadius: 15,
		borderWidth: 0.5,
		width: 400,
		alignItems: "center",
		marginTop: 15,
		paddingRight: 12,
	},
	containervitem: {
		flexDirection: "column",
		paddingLeft: 5,
		paddingRight: 5,
		paddingTop: 6,
		paddingBottom: 6,
		flexShrink: 1,
	},
	fonte: {
		color: "#fff",
		fontSize: 14,
	},
	fonteTitulo: {
		color: "#fff",
		fontSize: 18,
		fontWeight: "bold",
	},
});
