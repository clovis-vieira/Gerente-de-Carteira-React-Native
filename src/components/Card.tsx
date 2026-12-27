import { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Entypo from "@expo/vector-icons/Entypo";
import AntDesign from "@expo/vector-icons/AntDesign";
import { consulta } from "@/engine/consulta";
import {
	recuperarAtivoSqlite,
	abrirBancoCarteira,
	type PosicaoAtivo,
} from "@/db/sqlite";

type propCard = {
	id?: number;
	ticker: string;
	quantidade: number;
	numero?: number;
	precoAnterior?: number;
	precoAtual?: number;
	onAtualizarPreco?: (
		ticker: string,
		novoPreco: number,
		precoAnterior: number,
	) => void;
};

interface ExportaCard {
	id?: number;
	ticker: string;
	quantidade: number;
	numero?: number;
	nome: string;
	precoAnterior?: number;
	precoAtual?: number;
}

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
	precoAnterior = 0,
	precoAtual = 0,
	numero,
	onAtualizarPreco,
}: propCard) => {
	const [preco, setPreco] = useState(precoAtual);
	const [precoAnt, setPrecoAnt] = useState(numero);
	const [nome, setNome] = useState("");
	const [pregao, setPregao] = useState("");
	let x: PosicaoAtivo = {
		quantidade: 0,
		precoAnterior: 0,
		precoAtual: 0,
	};
	const [anterior, setAnterior] = useState(x);

	async function auxiliar() {
		try {
			const db = await abrirBancoCarteira();
			const anterior = await recuperarAtivoSqlite(db, ticker);
			setAnterior(anterior);
			const r = await consulta(ticker);
			setPreco(r.valor);
			setNome(r.nome);
			setPregao(r.pregao);
			// onAtualizarPreco?.(ticker, r.valor, precoAnt);
		} catch (e) {
			console.warn(`Erro na leitura dos dados de ${ticker}`, e);
		}
	}

	console.log(anterior);

	useEffect(() => {
		async function auxiliar() {
			try {
				const db = await abrirBancoCarteira();
				const anterior = await recuperarAtivoSqlite(db, ticker);
				setAnterior(anterior);
				const r = await consulta(ticker);
				setPreco(r.valor);
				setNome(r.nome);
				setPregao(r.pregao);
				// onAtualizarPreco?.(ticker, r.valor, precoAnt);
			} catch (e) {
				console.warn(`Erro na leitura dos dados de ${ticker}`, e);
			}
		}

		auxiliar();
		// let ativo = true;

		// consulta(ticker)
		// 	.then((r) => {
		// 		if (!ativo) return;
		// 		const preco = r.valor;
		// 		// if (preco > 0) {
		// 		// 	auxiliar();
		// 		// 	setPrecoAnt(anterior.precoAnterior);
		// 		// }
		// 		setPreco(r.valor);
		// 		setNome(r.nome);
		// 		setPregao(r.pregao);
		// 		// onAtualizarPreco?.(ticker, r.valor, precoAnt);
		// 	})
		// 	.catch((err) => {
		// 		console.warn(`Falha ao consultar ${ticker}:`, err);
		// 	});
		// // async function buscaAnterior(): Promise<number> {
		// // 	recuperarAtivoSqlite(await abrirBancoCarteira(), ticker)
		// // 		.then((r) => setPrecoAnt(r.precoAnterior))
		// // 		.catch((e) => console.warn(e));
		// // 	return precoAnt;
		// // }

		// return () => {
		// 	ativo = false;
		// };
	}, [ticker]);

	const cor = obterCorSinal(preco, precoAnt);

	return (
		<TouchableOpacity
			style={[styles.containerCard, { backgroundColor: cor }]}
			onPress={() => {
				const card = {
					ticker: ticker,
					precoAnterior: precoAnt,
					preco: preco,
					nome: nome,
					quantidade: quantidade,
				};
				console.log(`Saída do card de ${card.ticker}`, card);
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
