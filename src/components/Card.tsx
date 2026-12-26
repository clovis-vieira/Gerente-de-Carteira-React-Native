import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import { consulta } from "@/engine/consulta";

type propCard = {
	id?: number;
	ticker: string;
	quantidade: number;
	numero?: number;
	precoAnteriorInicial?: number;
	precoAtualInicial?: number;
	onAtualizarPreco?: (
		ticker: string,
		novoPreco: number,
		precoAnterior: number,
	) => void;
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

const Card = ({
	ticker,
	quantidade,
	precoAnteriorInicial = 0,
	precoAtualInicial = 0,
	onAtualizarPreco,
}: propCard) => {
	const [preco, setPreco] = useState(precoAtualInicial);
	const [precoAnt, setPrecoAnt] = useState(precoAnteriorInicial);
	const [nome, setNome] = useState("");
	const [pregao, setPregao] = useState("");

	useEffect(() => {
		let ativo = true;

		consulta(ticker)
			.then((r) => {
				if (!ativo) return;
				const anterior = precoAtualInicial;
				if (preco > 0) {
					setPrecoAnt(preco);
				} else {
					setPrecoAnt(anterior);
				}
				setPreco(r.valor);
				setNome(r.nome);
				setPregao(r.pregao);
				onAtualizarPreco?.(ticker, r.valor, anterior);
			})
			.catch((err) => {
				console.warn(`Falha ao consultar ${ticker}:`, err);
			});

		return () => {
			ativo = false;
		};
	}, [preco, ticker, precoAtualInicial, onAtualizarPreco]);

	const cor = obterCorSinal(preco, precoAnt);

	return (
		<TouchableOpacity
			style={[styles.containerCard, { backgroundColor: cor }]}
			onPress={() => {
				// ajuste aqui se quiser abrir detalhes ou disparar ação do card
			}}
		>
			<IconeSinal cor={cor} />
			<View style={styles.containervitem}>
				<Text style={styles.fonteTitulo}>
					{nome ? `${ticker} - ${nome}` : ticker}
				</Text>
				<View style={styles.containerh}>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Preço</Text>
						<Text style={styles.fonte}>{formataValor(preco)}</Text>
					</View>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Anterior</Text>
						<Text style={styles.fonte}>
							{formataValor(precoAnt)}
						</Text>
					</View>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Quantidade</Text>
						<Text style={styles.fonte}>{quantidade}</Text>
					</View>
				</View>
				<View style={styles.containerh}>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Data Pregão</Text>
						<Text style={styles.fonte}>{formataData(pregao)}</Text>
					</View>
					<View style={styles.containervitem}>
						<Text style={styles.fonte}>Montante</Text>
						<Text style={styles.fonte}>
							{formataValor(quantidade * preco)}
						</Text>
					</View>
				</View>
			</View>
		</TouchableOpacity>
	);
};

export default Card;

export const styles = StyleSheet.create({
	containerh: {
		flexDirection: "row",
		width: 300,
		alignItems: "center",
		paddingRight: 7,
		paddingLeft: 12,
		borderRadius: 45,
	},
	containerCard: {
		flexDirection: "row",
		borderStyle: "solid",
		borderColor: "black",
		borderRadius: 15,
		borderWidth: 0.5,
		width: 400,
		alignItems: "center",
		marginVertical: 10,
	},
	containervitem: {
		flexDirection: "column",
		paddingLeft: 5,
		paddingRight: 5,
		paddingTop: 10,
		paddingBottom: 10,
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
