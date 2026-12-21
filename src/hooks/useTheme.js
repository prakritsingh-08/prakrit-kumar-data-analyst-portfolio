// import { useEffect, useState } from "react";

// const getInitialTheme = () => {
// 	const theme = document.documentElement.dataset.theme;
// 	if (theme === "light" || theme === "dark") return theme;

// 	return window.matchMedia("(prefers-color-scheme: light)").matches
// 		? "light"
// 		: "dark";
// };

// export const useTheme = () => {
// 	const [theme, setTheme] = useState(getInitialTheme);

// 	useEffect(() => {
// 		document.documentElement.dataset.theme = theme;
// 		try {
// 			localStorage.setItem("theme", theme);
// 		} catch {
// 			/* storage blocked, ignore */
// 		}
// 	}, [theme]);

// 	const toggleTheme = () =>
// 		setTheme((t) => (t === "dark" ? "light" : "dark"));

// 	return { theme, toggleTheme };
// };

import { useEffect, useState } from "react";

export const THEMES = [
	"dark",
	"light",
	"emerald",
	"sunset",
	"lavender",
	"nordic",
	"rose-quartz",
	"cyberpunk",
	"sandstone",
	"deep-ocean",
	"forest-moss",
	"midnight-plum",
	"paper",
];

// Sirf light-mode wale themes yahan. Baaki sab automatically "dark" treat honge.
const LIGHT_THEMES = ["light", "lavender", "rose-quartz", "sandstone", "paper"];

const DEFAULT_THEME = "dark";

export function useTheme() {
	const [theme, setTheme] = useState(() => {
		try {
			const saved = localStorage.getItem("theme");
			return THEMES.includes(saved) ? saved : DEFAULT_THEME;
		} catch {
			// storage blocked (private mode / SSR) — safe fallback
			return DEFAULT_THEME;
		}
	});

	useEffect(() => {
		document.documentElement.dataset.theme = theme;
		try {
			localStorage.setItem("theme", theme);
		} catch {
			/* storage blocked, ignore */
		}
	}, [theme]);

	const isDark = !LIGHT_THEMES.includes(theme);

	// Cycle order = THEMES array order
	const cycleTheme = () =>
		setTheme(
			(current) => THEMES[(THEMES.indexOf(current) + 1) % THEMES.length],
		);

	return { theme, setTheme, cycleTheme, isDark };
}
