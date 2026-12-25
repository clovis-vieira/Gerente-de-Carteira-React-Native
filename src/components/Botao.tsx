import {
	StyleSheet,
	Text,
	Pressable,
	type PressableProps,
	type StyleProp,
	type ViewStyle,
} from "react-native";

export type BotaoProps = {
	title: string;
	onPress: PressableProps["onPress"];
	style?: StyleProp<ViewStyle>;
	disabled?: boolean;
};

export const Botao = ({ onPress, title, style, disabled }: BotaoProps) => {
	return (
		<Pressable
			disabled={disabled}
			onPress={onPress}
			style={({ pressed }) => [
				styles.container,
				pressed && styles.containerPressed,
				disabled && styles.containerDisabled,
				style,
			]}
		>
			<Text style={styles.textoBotao} numberOfLines={2}>
				{title}
			</Text>
		</Pressable>
	);
};

const styles = StyleSheet.create({
	container: {
		flex: 1,
		minHeight: 44,
		paddingHorizontal: 8,
		flexDirection: "row",
		flexWrap: "wrap",
		backgroundColor: "blue",
		borderRadius: 6,
		alignItems: "center",
		alignContent: "center",
		justifyContent: "center",
		borderWidth: 1,
		borderColor: "black",
	},
	containerPressed: {
		opacity: 0.85,
	},
	containerDisabled: {
		opacity: 0.5,
	},
	textoBotao: {
		color: "#ffffff",
		fontSize: 12,
		fontWeight: "600",
		textAlign: "center",
		flexShrink: 1,
	},
});
