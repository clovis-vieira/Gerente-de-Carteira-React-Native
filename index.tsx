import { registerRootComponent } from "expo";
import { InicioScreen } from "./src/screens/InicioScreen";
import { useColorScheme } from "react-native";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

function App() {
	const colorScheme = useColorScheme();
	useEffect(() => {
		SplashScreen.hideAsync();
	}, []);
	return <InicioScreen />;
}

registerRootComponent(App);
