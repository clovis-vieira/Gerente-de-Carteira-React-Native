import { registerRootComponent } from "expo";
import { InicioScreen } from "./src/screens/InicioScreen";

function App() {
	return <InicioScreen />;
}

registerRootComponent(App);

