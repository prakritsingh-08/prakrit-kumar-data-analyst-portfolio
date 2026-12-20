export default {
	content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
	theme: {
		extend: {
			keyframes: {
				"menu-enter": {
					from: { opacity: "0", transform: "translateY(-0.4rem)" },
					to: { opacity: "1", transform: "translateY(0)" },
				},
			},
			animation: {
				"menu-enter": "menu-enter 160ms ease-out",
			},
		},
	},
	plugins: [],
};