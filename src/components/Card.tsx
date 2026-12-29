import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
// import { consulta } from "@/engine/consulta";
import { recuperarAtivoSqlite } from "@/db/sqlite";
import { ModalAtivos } from "@/screens/ModalAtivos";

type PropCard = {
	id?: number;
	ticker: string;
	quantidade: number;
	numero?: number;
	precoAnterior?: number;
	precoAtual?: number;
	funcao?: any;
	variavel?: any;
	onPress?: any;
	nome?: string;
	dataPregao?: string;
};

function formataData(data_: string): string {
	if (!data_ || data_.length < 10) return "--/--/----";
	return `${data_.substring(8, 10)}/${data_.substring(5, 7)}/${data_.substring(0, 4)}`;
}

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

function obterCorModal(
	valorAtual: number,
	valorAntigo: number,
): "green" | "red" | "white" {
	if (valorAtual > valorAntigo) return "green";
	if (valorAtual < valorAntigo) return "red";
	return "white";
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

export const Card = ({
	ticker,
	quantidade,
	precoAnterior = 0,
	precoAtual = 0,
}: PropCard) => {
	const [preco, setPreco] = useState(precoAtual);
	const [precoAnt, setPrecoAnt] = useState(precoAnterior);
	const [nome, setNome] = useState("");
	const [pregao, setPregao] = useState("");
	const [estado, setEstado] = useState(false);

	useEffect(() => {
		async function carregaCarteira() {
			const carteira: PropCard | null =
				await recuperarAtivoSqlite(ticker);
			console.log(carteira);
			if (carteira) {
				setPreco(Number(carteira.precoAtual));
				setPrecoAnt(Number(carteira.precoAnterior));
				setNome(String(carteira.nome));
				setPregao(String(carteira.dataPregao));
			}
		}
		carregaCarteira();
	}, [ticker]);

	// useEffect(() => {
	// 	async function auxiliar() {
	// 		try {
	// 			setPrecoAnt(precoAnterior);
	// 			const r = await consulta(ticker);
	// 			setPreco(r.valor);
	// 			setNome(r.nome);
	// 			setPregao(r.pregao);
	// 		} catch (e) {
	// 			console.warn(`Erro na leitura dos dados de ${ticker}`, e);
	// 		}
	// 	}

	// 	auxiliar();
	// }, []);

	const cor = obterCorSinal(preco, precoAnt);
	const corModal = obterCorModal(preco, precoAnt);

	return (
		<>
			<TouchableOpacity
				style={[styles.containerCard, { backgroundColor: cor }]}
				onPress={() => setEstado(!estado)}
				activeOpacity={0.85}
			>
				{estado && (
					<ModalAtivos
						estado={estado}
						ticker={ticker}
						nome={nome}
						precoAnt={precoAnt}
						precoAtual={preco}
						quantidade={quantidade}
						corModal={corModal}
						onFechar={() => setEstado(false)}
					/>
				)}
				<View
					style={
						{
							// marginLeft: 10,
							// paddingLeft: 10,
						}
					}
				>
					<IconeSinal cor={cor} />
				</View>
				<View style={styles.containerv}>
					<Text
						style={styles.fonteTitulo}
						numberOfLines={1}
						ellipsizeMode="tail"
					>
						{nome ? `${ticker} - ${nome}` : ticker}
					</Text>
					<View style={styles.containerh}>
						<View style={styles.containervitem}>
							<Text style={styles.fonteRotulo}>Preço</Text>
							<Text style={styles.fonte} numberOfLines={1}>
								{formataValor(preco)}
							</Text>
						</View>
						<View style={styles.containervitem}>
							<Text style={styles.fonteRotulo}>Anterior</Text>
							<Text style={styles.fonte} numberOfLines={1}>
								{formataValor(precoAnt)}
							</Text>
						</View>
						<View style={styles.containervitem}>
							<Text style={styles.fonteRotulo}>Qtd</Text>
							<Text style={styles.fonte} numberOfLines={1}>
								{quantidade}
							</Text>
						</View>
					</View>
					<View style={styles.containerh}>
						<View style={styles.containervitem}>
							<Text style={styles.fonteRotulo}>Pregão</Text>
							<Text style={styles.fonte} numberOfLines={1}>
								{formataData(pregao)}
							</Text>
						</View>
						<View style={styles.containervitem}>
							<Text style={styles.fonteRotulo}>Montante</Text>
							<Text style={styles.fonte} numberOfLines={1}>
								{formataValor(quantidade * preco)}
							</Text>
						</View>
					</View>
				</View>
			</TouchableOpacity>
		</>
	);
};

export const styles = StyleSheet.create({
	containerh: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		gap: 8,
		width: "100%",
		// borderWidth: 1,
		// borderColor: "red",
	},
	containerCard: {
		flex: 1,
		paddingHorizontal: 10,
		paddingVertical: 10,
		overflow: "hidden",
		flexDirection: "row",
		alignItems: "center",
		borderRadius: 14,
		borderWidth: 0.5,
		borderColor: "black",
		// marginLeft: 10,
		// marginRight: 10,
		// paddingVertical: 8,
		// paddingRight: 12,
		width: "100%",
	},
	containerCardSoma: {
		// flex: 0.1,
		paddingHorizontal: 10,
		paddingVertical: 10,
		overflow: "hidden",
		// flexDirection: "column",
		borderRadius: 14,
		borderWidth: 0.5,
		borderColor: "black",
		alignSelf: "center",
		// width: "150%",

		flexDirection: "row",
		// backgroundColor: cor,
		width: "100%",
		// overflow: "hidden",
		// alignSelf: "stretch",

		// flexShrink: 1,
	},
	containerv: {
		// flex: 1,
		// minWidth: 0,
		flexShrink: 1,
		flexDirection: "column",
		paddingLeft: 10,
		gap: 4,
		// borderWidth: 1,
		// borderColor: "red",
	},

	containervitem: {
		// flex: 1,
		minWidth: 0,
		flexDirection: "column",
		paddingVertical: 2,
		// borderWidth: 1,
		// borderColor: "red",
	},

	fonteRotulo: {
		color: "rgba(255,255,255,0.85)",
		fontSize: 11,
	},
	fonte: {
		color: "#fff",
		fontSize: 13,
		fontWeight: "500",
	},
	fonteTitulo: {
		color: "#fff",
		fontSize: 16,
		fontWeight: "bold",
	},
});
