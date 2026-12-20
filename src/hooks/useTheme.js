// src/hooks/useTheme.js
import { useEffect, useState } from "react";

const getInitialTheme = () => {
	const theme = document.documentElement.dataset.theme;
	if (theme === "light" || theme === "dark") return theme;

	return window.matchMedia("(prefers-color-scheme: light)").matches
		? "light"
		: "dark";
};

export const useTheme = () => {
	const [theme, setTheme] = useState(getInitialTheme);

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem("theme", theme);
		} catch {
			/* storage blocked, ignore */
		}
	}, [theme]);

	const toggleTheme = () =>
		setTheme((t) => (t === "dark" ? "light" : "dark"));

	return { theme, toggleTheme };
};