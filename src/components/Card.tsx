import {
	View,
	Text,
	// Alert,
	// Image,
	// Pressable,
	// Button,
	TouchableOpacity,
} from "react-native";
// import { styles } from "./Styles";
// import Botao from "@components/Botao/Botao";
import { useEffect, useState } from "react";
import { consulta } from "@/engine/consulta";

import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";

import { carteira } from "@/engine/carteira";

const handlePress = function (tipo: string) {
	alert(`Clicou em um tipo ${tipo}`);
};

function formataData(data_: string): string {
	return `${data_.substring(8, 10)}/${data_.substring(5, 7)}/${data_.substring(0, 4)}`;
}

function formataValor(valor: number): string {
	return new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL",
	}).format(valor);
}

type propCard = {
	id?: number;
	ticker: string;
	quantidade: number;
	numero: number;
};

const Card = ({ ticker, quantidade, numero }: propCard) => {
	let corFundo: string = "";
	// const [corFundo, setCorFundo] = useState("");
	function sinal(ticker: string) {
		const valorAtual: number = carteira[ticker].precoAtual;
		const valorAntigo: number = carteira[ticker].precoAnterior;
		if (valorAtual > valorAntigo) {
			corFundo = "green";
			// setCorFundo("green");
			return (
				<Entypo
					name="arrow-with-circle-up"
					size={50}
					color="white"
					paddingLeft={10}
				/>
			);
		} else if (valorAtual < valorAntigo) {
			corFundo = "red";
			// setCorFundo("red");
			return (
				<Entypo
					name="arrow-with-circle-down"
					size={50}
					color="white"
					paddingLeft={10}
				/>
			);
		} else {
			corFundo = "blue";
			// styles.containervitem.backgroundColor = "blue";
			// setCorFundo("blue");
			return (
				<AntDesign
					name="minus-circle"
					size={50}
					color="white"
					paddingLeft={10}
				/>
			);
		}
	}

	function sinal2(ticker: string): string {
		const valorAtual: number = carteira[ticker].precoAtual;
		const valorAntigo: number = carteira[ticker].precoAnterior;
		if (valorAtual > valorAntigo) return "green";
		else if (valorAtual < valorAntigo) return "red";
		else return "blue";
	}

	const [preco, setPreco] = useState(0);
	const [precoAnt, setPrecoAnt] = useState(0);
	const [nome, setNome] = useState("");
	const [pregao, setPregao] = useState("");

	useEffect(() => {
		consulta(ticker).then((r) => {
			setPreco(r.valor);
			setPrecoAnt(carteira[ticker].precoAtual);
			setNome(r.nome);
			setPregao(r.pregao);
			carteira[ticker].precoAnterior = carteira[ticker].precoAtual;
			carteira[ticker].precoAtual = r.valor;
		});
	}, []);

	return (
		<>
			<TouchableOpacity
				style={[
					styles.containerCard,
					{ backgroundColor: sinal2(ticker) },
				]}
			>
				{sinal(ticker)}
				<View style={[styles.containervitem]}>
					<Text style={styles.fonteTitulo}>
						{ticker + " - " + nome}
					</Text>
					<View style={[styles.containerh]}>
						<View style={[styles.containervitem]}>
							<Text style={styles.fonte}>Preço</Text>
							<Text style={styles.fonte}>
								{formataValor(preco)}
							</Text>
						</View>
						<View style={[styles.containervitem]}>
							<Text style={styles.fonte}>Anterior</Text>
							<Text style={styles.fonte}>
								{formataValor(precoAnt)}
							</Text>
						</View>
						<View style={[styles.containervitem]}>
							<Text style={styles.fonte}>Quantidade</Text>
							<Text style={styles.fonte}>{quantidade}</Text>
						</View>
					</View>
					<View style={styles.containerh}>
						<View style={[styles.containervitem]}>
							<Text style={styles.fonte}>Data Pregão</Text>
							<Text style={styles.fonte}>
								{formataData(pregao)}
							</Text>
						</View>

						<View style={[styles.containervitem]}>
							<Text style={styles.fonte}>Montante</Text>
							<Text style={styles.fonte}>
								{formataValor(quantidade * preco)}
							</Text>
						</View>
					</View>
				</View>
			</TouchableOpacity>
		</>
	);
};

export default Card;

import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
	container: {
		borderStyle: "solid",
		borderColor: "black",
		borderWidth: 1,
		width: 300,
		borderRadius: 55,
		backgroundColor: "lightblue",
	},
	containerh: {
		flexDirection: "row",
		borderStyle: "solid",
		borderColor: "black",
		borderWidth: 0,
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
	},
	containerv: {
		flexDirection: "column",
		borderStyle: "solid",
		borderColor: "black",
		borderWidth: 0,
		width: 300,
		paddingLeft: 15,
		paddingRight: 15,
		paddingTop: 10,
		paddingBottom: 10,
	},
	containervitem: {
		flexDirection: "column",
		borderStyle: "solid",
		borderColor: "black",
		borderWidth: 0,
		paddingLeft: 5,
		paddingRight: 5,
		paddingTop: 10,
		paddingBottom: 10,
		fontSize: 8,
		// backgroundColor: "white",
		fontStyle: "normal",
		color: "red",
	},
	pressable: {
		padding: 20,
		borderRadius: 10,
		marginTop: 20,
		marginBottom: 20,
		marginLeft: 20,
		marginRight: 20,
		// backgroundColor: "blue",
	},
	pressable2: {
		padding: 20,
		borderRadius: 10,
		marginTop: 20,
		marginBottom: 20,
		marginLeft: 20,
		marginRight: 20,
		// backgroundColor: "blue",
		backgroundColor: "orange",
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

// export default styles;
