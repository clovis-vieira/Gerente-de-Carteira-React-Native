import { StyleSheet, Text, View, Button } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { carteira } from "@/engine/carteira";
import { preencheCarteira, abrirBancoCarteira } from "@/engine/sqlite";
// import { db } from "@/engine/sqlite";

const Index = () => {
	// const db = await abrirBancoCarteira();
	const navigation = useNavigation<any>();

	const db: null = null;

	return (
		<View>
			<Text>first</Text>
			{/* <Button
				title="Cadastro de Ativos"
				onPress={() => {
					navigation.navigate("CadAtivos");
				}}
			/> */}
			<Button
				title="Exibição de Ativos"
				onPress={() => {
					navigation.navigate("Index");
				}}
			/>
			<Button
				title="Inicialização de Ativos"
				onPress={() => {
					// preencheCarteira(db, carteira);
				}}
			/>
			<Button
				title="Retornar"
				onPress={() => {
					navigation.navigate("Home");
				}}
			/>
		</View>
	);
};

const styles = StyleSheet.create({});

export default Index;
