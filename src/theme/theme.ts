export type ThemeMode = "light" | "dark";

export interface AppTheme {
	mode: ThemeMode;
	colors: {
		background: string;
		surface: string;
		card: string;
		text: string;
		border: string;
		primary: string;
	};
}

export const lightTheme: AppTheme = {
	mode: "light",
	colors: {
		background: "#e5e7eb",
		surface: "#f8fafc",
		card: "#ffffff",
		text: "#0f172a",
		border: "#cbd5e1",
		primary: "#1d4ed8",
	},
};

export const darkTheme: AppTheme = {
	mode: "dark",
	colors: {
		background: "#061128",
		surface: "#0b1d3a",
		card: "#12294d",
		text: "#f8fafc",
		border: "#334155",
		primary: "#38bdf8",
	},
};
