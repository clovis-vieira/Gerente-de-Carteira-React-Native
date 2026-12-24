import { StyleSheet, Text, View, Button } from "react-native";
import React from "react";

type Props = {
	texto: string;
	funcao: any;
};

const Botao = (props: Props) => {
	return (
		<>
			<Button title={props.texto} onPress={props.funcao}></Button>
		</>
	);
};

export default Botao;

const styles = StyleSheet.create({});
