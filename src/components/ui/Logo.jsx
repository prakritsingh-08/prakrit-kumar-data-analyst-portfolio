import { useId } from "react";

const LETTERS = "M10 37V11h8a7.5 7.5 0 0 1 0 15h-8 M29 11v26 M40 11L29 26 M33 22l8 15";

const Logo = ({ className = "h-12 w-12" }) => {
	const id = useId();

	return (
		<svg
			viewBox="0 0 52 52"
			fill="none"
			role="img"
			aria-label="Prakrit Kumar logo"
			strokeLinecap="round"
			strokeLinejoin="round"
			className={`${className} group cursor-pointer transition-transform duration-300 hover:-rotate-6 hover:scale-115 hover:drop-shadow-[0_0_10px_var(--color-accent)]`}>
			<defs>
				<linearGradient id={id} x1="8" y1="8" x2="44" y2="40" gradientUnits="userSpaceOnUse">
					<stop offset="0" style={{ stopColor: "var(--color-ring-cyan)" }} />
					<stop offset="0.5" style={{ stopColor: "var(--color-accent)" }} />
					<stop offset="1" style={{ stopColor: "var(--color-ring-pink)" }} />
				</linearGradient>
			</defs>

			<g transform="translate(5 0) skewX(-8)">
				{/* 3D depth */}
				{[5, 4, 3, 2, 1].map((n) => (
					<path
						key={n}
						d={LETTERS}
						transform={`translate(${n * 0.8} ${n * 0.8})`}
						strokeWidth="6"
						style={{ stroke: "color-mix(in srgb, var(--color-accent) 45%, black)" }}
					/>
				))}

				{/* Front face */}
				<path d={LETTERS} stroke={`url(#${id})`} strokeWidth="6" />

				{/* Shine */}
				<path
					d={LETTERS}
					stroke="white"
					strokeWidth="1.2"
					className="opacity-60 transition-opacity duration-300 group-hover:opacity-100"
				/>
			</g>
		</svg>
	);
};

export default Logo;