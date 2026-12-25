// import { registerRootComponent } from "expo";

// // import App from "./src/app/inicio/App";
// import App from "./src/app/inicio/App";

// const testex: string = "Isso é um teste";

// // registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// // It also ensures that whether you load the app in Expo Go or in a native build,
// // the environment is set up appropriately
// registerRootComponent(App);

import { registerRootComponent } from "expo";
import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
// import Inicio from "./src/app/inicio/App";
// import About from "./src/app/inicio/About";
// import Index from "./src/app/Home/App";
// import Home from "./src/Index";
import { InicioScreen } from "./src/screens/InicioScreen";
// import CadAtivos from "./src/CadAtivos";

const RootStack = createNativeStackNavigator({
	initialRouteName: "InicioScreen",
	screens: {
		InicioScreen: {
			screen: InicioScreen,
			options: { title: "Gerente de Carteira" },
		},
		// Inicio: {
		// 	screen: Inicio,
		// 	options: { title: "Index" },
		// },
		// About: {
		// 	screen: About,
		// 	options: { title: "Sobre" },
		// },
		// Index: {
		// 	screen: Index,
		// 	options: { title: "Principal" },
		// },
		// Home: {
		// 	screen: Home,
		// 	options: { title: "Home" },
		// },
		// CadAtivos: {
		// 	screen: CadAtivos,
		// 	options: { title: "CadAtivos" },
		// },
	},
});

const App = createStaticNavigation(RootStack);

registerRootComponent(App);
