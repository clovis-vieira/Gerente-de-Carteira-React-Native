import { Text } from "react-native";

type calculaIrProps = {
	precoAtual: number;
	precoAnt: number;
	quantidade: number;
};
export const CalculaIr = ({
	precoAtual,
	precoAnt,
	quantidade,
}: calculaIrProps) => {
	if (precoAtual > precoAnt) {
		return (
			<Text>
				((precoAtual - precoAnt) * quantidade * 0.15).toFixed(2)
			</Text>
		);
	} else {
		return <Text>R$ 0,00</Text>;
	}
};
