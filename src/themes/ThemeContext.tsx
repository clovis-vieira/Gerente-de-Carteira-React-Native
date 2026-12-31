import {
	createContext,
	useContext,
	useMemo,
	useState,
	type ReactNode,
} from "react";
import { darkTheme, lightTheme, type AppTheme, type ThemeMode } from "./theme";

interface ThemeContextValue {
	mode: ThemeMode;
	theme: AppTheme;
	toggleTheme: () => void;
	setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
	const [mode, setMode] = useState<ThemeMode>("dark");

	const value = useMemo<ThemeContextValue>(() => {
		const theme = mode === "dark" ? darkTheme : lightTheme;
		return {
			mode,
			theme,
			setMode,
			toggleTheme: () =>
				setMode((prev) => (prev === "dark" ? "light" : "dark")),
		};
	}, [mode]);

	return (
		<ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
	);
};

export const useTheme = () => {
	const ctx = useContext(ThemeContext);
	if (!ctx) {
		throw new Error("useTheme deve ser usado dentro de ThemeProvider");
	}
	return ctx;
};
