import { StyleSheet, Text, Modal, TouchableOpacity, View } from "react-native";
import { CalculaIr } from "@/engine/Funcoes";
// import { Botao } from "@/components/Botao";

interface ModalProps {
	estado: boolean;
	ticker?: string;
	nome?: string;
	precoAnt?: number;
	precoAtual?: number;
	quantidade?: number;
	corModal?: string;
	onFechar?: () => void;
}

export const ModalAtivos = ({
	estado,
	ticker,
	nome,
	precoAnt = 0,
	precoAtual = 0,
	quantidade = 0,
	corModal = "white",
	onFechar = () => null,
}: ModalProps) => {
	function calculaSaldoIr() {
		if (precoAtual > precoAnt) {
			((precoAtual - precoAnt) * quantidade * 0.85).toFixed(2);
		} else {
			return "R$ " + ((precoAtual - precoAnt) * quantidade).toFixed(2);
		}
	}
	return (
		<>
			<Modal
				style={styles.modalView}
				animationType="slide"
				transparent={false}
				onRequestClose={onFechar}
				visible={estado}
			>
				<TouchableOpacity style={styles.containerView}>
					<View style={styles.containerConteudo}>
						<Text style={styles.textModal}>Ativo: {ticker}</Text>
						<Text style={styles.textModal}>Nome: {nome}</Text>
						<Text style={styles.textModal}>
							Quantidade: {quantidade}
						</Text>
						<Text style={styles.textModal}>
							Preço Médio: {precoAnt.toFixed(2)}
						</Text>
						<Text style={styles.textModal}>
							Montante original:{" "}
							{(precoAnt * quantidade).toFixed(2)}
						</Text>
						<Text style={styles.textModal}>
							Preço Atual:{" "}
							<Text style={{ color: corModal }}>
								{" "}
								{precoAtual.toFixed(2)}
							</Text>
						</Text>
						<Text style={styles.textModal}>
							Montante Atual:{" "}
							{(precoAtual * quantidade).toFixed(2)}
						</Text>
						<Text style={styles.textModal}>
							Variação (%):{" "}
							{(100 * (precoAtual / precoAnt - 1)).toFixed(2)}%
						</Text>
						<Text style={styles.textModal}>
							Variação R${" "}
							{((precoAtual - precoAnt) * quantidade).toFixed(2)}
						</Text>
						<Text style={styles.textModal}>
							{" "}
							IR: (Venda) R$
							{precoAtual >= precoAnt
								? (
										(precoAtual - precoAnt) *
										quantidade *
										0.15
									).toFixed(2)
								: "0,00"}
						</Text>
						<Text style={styles.textModal}>
							Saldo (Venda) R${" "}
							{precoAtual >= precoAnt
								? (
										(precoAtual - precoAnt) *
										quantidade *
										0.85
									).toFixed(2)
								: "0,00"}
						</Text>
					</View>
					{/* <View>
						<Botao
							title="Fechar Modal"
							onPress={() => {
								onFechar();
							}}
						/>
					</View> */}
				</TouchableOpacity>
			</Modal>
		</>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 0.5,
		marginTop: 200,
		backgroundColor: "rgba(127, 127, 127, 0.3)",
	},
	containerDark: {
		flex: 0.5,
		marginTop: 200,
		backgroundColor: "rgba(127, 127, 127, 0.3)",
	},
	containerView: {
		flex: 1,
		backgroundColor: "rgba(45, 207, 13, 0.0)",
		gap: 14,
	},
	textModal: {
		color: "#ffffff",
		fontSize: 16,
		textAlign: "center",
	},
	textModalDark: {
		color: "#ffffff",
		fontSize: 16,
		textAlign: "center",
	},
	modalView: {
		flex: 0.5,
		margin: 20,
		backgroundColor: "black",
		borderRadius: 20,
		padding: 35,
		alignItems: "center",
		shadowColor: "#000",
		shadowOffset: {
			width: 0,
			height: 2,
		},
		shadowOpacity: 0.25,
		shadowRadius: 4,
		elevation: 5,
	},
	containerConteudo: {
		gap: 10,
	},
});
