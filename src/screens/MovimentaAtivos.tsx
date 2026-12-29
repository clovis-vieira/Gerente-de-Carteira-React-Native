import { StyleSheet, Text, TextInput, View, Alert } from "react-native";
import { useState } from "react";
import {
	salvarMovimentacaoSqlite,
	type PosicaoHistorico,
	carregarCarteiraSqlite,
	recuperarAtivoSqlite,
	salvarCarteiraSqlite,
	apagarPosicao,
	type PosicaoAtivo,
} from "@/db/sqlite";
import { consulta, type Busca } from "@/engine/consulta";
import { Botao } from "@/components/Botao";

type TipoOperacao = "C" | "V";

type MovimentaAtivosProps = {
	tipoOperacao: TipoOperacao;
};

function parseNumero(valor: string): number {
	const limpo = valor.replace(",", ".").trim();
	const n = Number(limpo);
	return Number.isFinite(n) ? n : 0;
}

export const MovimentaAtivos = ({ tipoOperacao }: MovimentaAtivosProps) => {
	const oper = tipoOperacao === "C" ? "Compra" : "Venda";

	const [ticker, setTicker] = useState("");
	const [quantidade, setQuantidade] = useState("");
	const [precoAtual, setPrecoAtual] = useState("");
	const [precoAnterior, setPrecoAnterior] = useState("");
	const [dataTransacao, setDataTransacao] = useState("");
	const [nome, setNome] = useState("");
	const [salvando, setSalvando] = useState(false);

	async function buscaSqlite(): Promise<void> {
		const simbolo = ticker.trim().toUpperCase();
		if (simbolo.length < 5) return;

		try {
			const ativo = await recuperarAtivoSqlite(simbolo);

			if (ativo === null) {
				const resposta: Busca = await consulta(simbolo);
				const precoFormatado = resposta.valor.toFixed(2);
				const dataFormatada =
					resposta.pregao || new Date().toISOString().split("T")[0];

				setNome(resposta.nome || simbolo);
				setPrecoAtual(precoFormatado);
				setPrecoAnterior(precoFormatado);
				setDataTransacao(dataFormatada);
			} else {
				setNome(ativo.nome || simbolo);
				setPrecoAtual(ativo.precoAtual.toFixed(2));
				setPrecoAnterior(ativo.precoAnterior.toFixed(2));
				setDataTransacao(
					ativo.dataPregao || new Date().toISOString().split("T")[0],
				);
			}
		} catch (e) {
			console.warn(`Erro ao buscar dados de ${simbolo}:`, e);
		}
	}

	function limparTela() {
		setNome("");
		setQuantidade("");
		setTicker("");
		setPrecoAtual("");
		setPrecoAnterior("");
		setDataTransacao("");
	}

	async function cadastraAtivo() {
		if (salvando) return;

		const simbolo = ticker.trim().toUpperCase();
		const qtdOp = parseNumero(quantidade);
		const precoOp = parseNumero(precoAtual);
		const dataOp =
			dataTransacao.trim() || new Date().toISOString().split("T")[0];

		if (simbolo.length < 4) {
			Alert.alert("Informe um ticker válido.");
			return;
		}
		if (qtdOp <= 0) {
			Alert.alert("Informe uma quantidade maior que zero.");
			return;
		}
		if (precoOp <= 0) {
			Alert.alert("Informe um preço maior que zero.");
			return;
		}

		setSalvando(true);
		try {
			const ativoAnterior = await recuperarAtivoSqlite(simbolo);

			const qtdBase = ativoAnterior?.quantidade ?? 0;
			const pmBase = ativoAnterior?.precoAnterior ?? precoOp;
			const nomeBase = (ativoAnterior?.nome || nome || simbolo).trim();

			if (tipoOperacao === "V") {
				if (!ativoAnterior || qtdBase <= 0) {
					Alert.alert("Ativo inexistente na carteira.");
					return;
				}
				if (qtdOp > qtdBase) {
					Alert.alert(
						"Não é possível vender mais do que a quantidade em carteira.",
					);
					return;
				}
			}

			const novaQtd =
				tipoOperacao === "C" ? qtdBase + qtdOp : qtdBase - qtdOp;

			const novoPm =
				tipoOperacao === "C"
					? (qtdBase * pmBase + qtdOp * precoOp) / novaQtd
					: pmBase;

			const historico: PosicaoHistorico = {
				operacao: tipoOperacao,
				ticker: simbolo,
				quantidade: qtdOp,
				preco: precoOp,
				dataTransacao: dataOp,
			};

			await salvarMovimentacaoSqlite(historico);

			if (tipoOperacao === "V" && novaQtd === 0) {
				await apagarPosicao(simbolo);
				Alert.alert(`Ativo ${simbolo} zerado e removido das posições.`);
			} else {
				const posicaoAtualizada: PosicaoAtivo = {
					ticker: simbolo,
					nome: nomeBase,
					quantidade: novaQtd,
					precoAnterior: novoPm,
					precoAtual: precoOp,
					dataPregao: dataOp,
				};
				await salvarCarteiraSqlite(posicaoAtualizada);
			}

			const carteiraAtual = await carregarCarteiraSqlite();
			console.log(
				"Carteira SQLite:",
				JSON.stringify(carteiraAtual, null, 2),
			);
			console.log(precoAnterior);

			limparTela();
		} catch (e) {
			console.error("Erro ao registrar movimentação:", e);
			Alert.alert("Falha ao salvar a movimentação.");
		} finally {
			setSalvando(false);
		}
	}

	return (
		<View style={styles.container}>
			<Text style={styles.boxTitulo}>Cadastro de {oper}:</Text>

			<Text style={styles.boxText}>Ticker do Ativo:</Text>
			<TextInput
				value={ticker}
				onChangeText={(t) => setTicker(t.toUpperCase())}
				placeholder="Ticker do ativo"
				style={styles.boxTextInput}
				onBlur={buscaSqlite}
			/>

			<Text style={styles.boxText}>Nome do Ativo:</Text>
			<TextInput
				value={nome}
				placeholder="Nome do ativo"
				style={styles.boxTextInput}
				editable={false}
			/>

			<Text style={styles.boxText}>Quantidade:</Text>
			<TextInput
				value={quantidade}
				onChangeText={setQuantidade}
				keyboardType="numeric"
				placeholder="Quantidade do ativo"
				style={styles.boxTextInput}
			/>

			<Text style={styles.boxText}>Preço da operação:</Text>
			<TextInput
				value={precoAtual}
				onChangeText={setPrecoAtual}
				keyboardType="numeric"
				placeholder="Preço atual do ativo"
				style={styles.boxTextInput}
			/>

			<Text style={styles.boxText}>Data da operação:</Text>
			<TextInput
				value={dataTransacao}
				onChangeText={setDataTransacao}
				placeholder="AAAA-MM-DD"
				style={styles.boxTextInput}
			/>

			<View style={styles.containerBotoes}>
				<Botao
					title={salvando ? "Salvando..." : "Submeter"}
					onPress={cadastraAtivo}
					disabled={salvando}
				/>
				<Botao
					title="Retornar"
					onPress={limparTela}
					disabled={salvando}
				/>
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	containerBotoes: {
		flexDirection: "row",
		paddingHorizontal: 20,
		gap: 10,
	},
	container: {
		flexDirection: "column",
		paddingHorizontal: 20,
		gap: 10,
		backgroundColor: "#fefefe",
		paddingVertical: 15,
		borderRadius: 15,
	},
	boxTextInput: {
		borderWidth: 1,
		width: 300,
		marginBottom: 10,
		paddingHorizontal: 8,
	},
	boxText: {
		width: 300,
		marginBottom: 0,
		marginTop: 0,
	},
	boxTitulo: {
		width: 300,
		marginVertical: 15,
		// color: "blue",
		textAlign: "center",
		fontSize: 20,
		fontWeight: "500",
	},
});
