import { useState, useEffect, useRef } from "react";
import { Link, scroller } from "react-scroll";
import {
	FaHome,
	FaUser,
	FaLaptopCode,
	FaFolderOpen,
	FaSun,
	FaMoon,
	FaLeaf,
	FaCloudSun,
	FaGem,
	FaSnowflake,
	FaHeart,
	FaBolt,
	FaMountain,
	FaWater,
	FaTree,
	FaStar,
	FaFile,
} from "react-icons/fa";
import logo from "../../assets/p logo.png";
import contact from "../../assets/contact.png";
import { useTheme, THEMES } from "../../hooks/useTheme";

const navItems = [
	{ to: "intro", label: "Home", icon: FaHome },
	{ to: "skills", label: "Skills", icon: FaLaptopCode },
	{ to: "projects", label: "Projects", icon: FaFolderOpen },
	{ to: "about", label: "About", icon: FaUser },
];

// Har theme ka apna icon + color
const themeIcons = {
	dark: { Icon: FaMoon, color: "text-indigo-400" },
	light: { Icon: FaSun, color: "text-amber-500" },
	emerald: { Icon: FaLeaf, color: "text-emerald-400" },
	sunset: { Icon: FaCloudSun, color: "text-orange-400" },
	lavender: { Icon: FaGem, color: "text-violet-500" },
	nordic: { Icon: FaSnowflake, color: "text-sky-300" },
	"rose-quartz": { Icon: FaHeart, color: "text-rose-500" },
	cyberpunk: { Icon: FaBolt, color: "text-fuchsia-400" },
	sandstone: { Icon: FaMountain, color: "text-amber-700" },
	"deep-ocean": { Icon: FaWater, color: "text-cyan-400" },
	"forest-moss": { Icon: FaTree, color: "text-lime-400" },
	"midnight-plum": { Icon: FaStar, color: "text-yellow-400" },
	paper: { Icon: FaFile, color: "text-gray-700" },
};

const capitalize = (text) =>
	text
		.split("-")
		.map((word) => word[0].toUpperCase() + word.slice(1))
		.join(" ");

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const toggleRef = useRef(null);
	const menuRef = useRef(null);
	const { theme, cycleTheme } = useTheme();

	const { Icon: ThemeIcon, color: themeIconColor } = themeIcons[theme];
	const nextTheme = THEMES[(THEMES.indexOf(theme) + 1) % THEMES.length];
	const themeLabel = `Theme: ${capitalize(theme)}. Click to switch to ${capitalize(nextTheme)}`;

	const goToContact = () => {
		setMenuOpen(false);
		scroller.scrollTo("contact", {
			smooth: true,
			duration: 500,
			offset: -80,
		});
	};

	// Menu band karo: bahar click, Escape key
	useEffect(() => {
		if (!menuOpen) return;

		const handleClick = (event) => {
			if (
				toggleRef.current?.contains(event.target) ||
				menuRef.current?.contains(event.target)
			) {
				return;
			}
			setMenuOpen(false);
		};

		const handleKeyDown = (event) => {
			if (event.key === "Escape") setMenuOpen(false);
		};

		document.addEventListener("mousedown", handleClick);
		document.addEventListener("touchstart", handleClick);
		document.addEventListener("keydown", handleKeyDown);

		return () => {
			document.removeEventListener("mousedown", handleClick);
			document.removeEventListener("touchstart", handleClick);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [menuOpen]);

	// Screen bada ho jaye (rotate / resize) to mobile menu apne aap band
	useEffect(() => {
		const mq = window.matchMedia("(min-width: 1024px)");
		const onChange = (event) => {
			if (event.matches) setMenuOpen(false);
		};
		mq.addEventListener("change", onChange);
		return () => mq.removeEventListener("change", onChange);
	}, []);

	// Breakpoints: < 1024px = hamburger menu (mobile + tablet), >= 1024px = full navbar
	const menuClassName = `absolute right-3 top-[calc(100%_+_0.5rem)] z-20 flex max-h-[calc(100dvh_-_5.5rem)] w-[min(20rem,calc(100vw_-_1.5rem))] flex-col items-stretch gap-[0.45rem] overflow-y-auto rounded-2xl border border-border bg-surface-raised p-[0.6rem] shadow-menu backdrop-blur-[16px] motion-reduce:animate-none sm:right-6 ${
		menuOpen ? "flex animate-menu-enter" : "hidden"
	} lg:static lg:z-auto lg:grid lg:max-h-none lg:w-auto lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-[clamp(1rem,2.5vw,2rem)] lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none lg:animate-none`;

	const menuLinkClassName =
		"cursor-pointer relative flex w-full items-center gap-2.5 rounded-[0.7rem] px-4 py-[0.85rem] text-base font-medium text-text-muted transition-colors duration-200 hover:bg-surface-link-hover hover:text-text focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] lg:inline-flex lg:w-auto lg:rounded-[0.65rem] lg:px-3 lg:py-3 lg:text-[0.9rem] lg:hover:bg-transparent lg:after:absolute lg:after:bottom-[0.4rem] lg:after:left-3 lg:after:right-3 lg:after:h-0.5 lg:after:origin-center lg:after:scale-x-0 lg:after:rounded-full lg:after:bg-accent lg:after:content-[''] lg:after:transition-transform lg:after:duration-200 lg:hover:after:scale-x-100 lg:focus-visible:after:scale-x-100 xl:px-4 xl:text-[0.95rem] xl:after:left-4 xl:after:right-4 2xl:text-base";

	const activeLinkClassName =
		"text-accent! bg-accent/10 lg:bg-transparent lg:after:scale-x-100!";

	const contactButtonClassName =
		"cursor-pointer mt-[0.15rem] inline-flex min-h-[2.8rem] w-full items-center justify-center gap-[0.6rem] rounded-full border border-accent-border bg-accent px-[1.15rem] py-[0.7rem] [font:inherit] text-[0.9rem] font-bold text-accent-contrast transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-accent-hover active:translate-y-0 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none lg:mt-0 lg:min-h-[2.9rem] lg:w-auto lg:px-[1.15rem] lg:py-[0.7rem] 2xl:min-h-[3.1rem] 2xl:px-6 2xl:text-base";

	const controlButtonClassName =
		"cursor-pointer inline-flex h-[2.65rem] w-[2.65rem] items-center justify-center rounded-[0.85rem] border border-border-strong bg-surface-control text-text-control transition-colors duration-200 hover:border-accent hover:bg-surface-control-hover hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none sm:h-[2.8rem] sm:w-[2.8rem] 2xl:h-[3rem] 2xl:w-[3rem]";

	return (
		<nav className="sticky top-0 z-10 w-full border-b border-accent-border bg-surface/60 shadow-navbar backdrop-blur-md backdrop-saturate-150">
			{/* Andar ka container: bade screen pe content center + max width */}
			<div className="mx-auto grid min-h-16 w-full max-w-360 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-2 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-[clamp(1rem,2.5vw,2rem)] lg:px-[clamp(1.25rem,4vw,4rem)] 2xl:min-h-20">
				{/* Logo */}
				<div>
					<Link to="intro" smooth duration={500} offset={-80}>
						<img
							src={logo}
							alt="Home"
							className="cursor-pointer h-12 w-12 object-contain drop-shadow-logo sm:h-14 sm:w-14 lg:h-17 lg:w-17 2xl:h-20 2xl:w-20"
						/>
					</Link>
				</div>

				{/* Links + Contact */}
				<div
					ref={menuRef}
					className={menuClassName}
					id="primary-navigation">
					<div className="flex w-full flex-col items-stretch gap-[0.15rem] lg:min-w-0 lg:flex-row lg:items-center lg:justify-center lg:gap-1">
						{navItems.map(({ to, label, icon: Icon }) => (
							<Link
								key={to}
								to={to}
								spy
								smooth
								duration={500}
								offset={-80}
								activeClass={activeLinkClassName}
								className={menuLinkClassName}
								onClick={() => setMenuOpen(false)}>
								<Icon
									aria-hidden="true"
									className="h-4 w-4 shrink-0"
								/>
								{label}
							</Link>
						))}
					</div>
					<button
						className={contactButtonClassName}
						type="button"
						onClick={goToContact}>
						<img
							src={contact}
							alt=""
							className="h-[1.1rem] w-[1.1rem] object-contain"
						/>
						Contact Me
					</button>
				</div>

				{/* Right side: theme switcher + hamburger */}
				<div className="flex items-center gap-2 sm:gap-3">
					<button
						className={controlButtonClassName}
						type="button"
						onClick={cycleTheme}
						title={themeLabel}
						aria-label={themeLabel}>
						<ThemeIcon
							key={theme}
							aria-hidden="true"
							className={`h-5 w-5 animate-menu-enter motion-reduce:animate-none 2xl:h-6 2xl:w-6 ${themeIconColor}`}
						/>
					</button>

					<button
						ref={toggleRef}
						className={`${controlButtonClassName} lg:hidden`}
						type="button"
						aria-label={
							menuOpen
								? "Close navigation menu"
								: "Open navigation menu"
						}
						aria-expanded={menuOpen}
						aria-controls="primary-navigation"
						onClick={() => setMenuOpen((isOpen) => !isOpen)}>
						<span
							className={`relative block h-0.5 w-[1.2rem] rounded-full bg-current transition-transform duration-200 motion-reduce:transition-none ${
								menuOpen ? "rotate-45" : ""
							}`}
							aria-hidden="true">
							<span
								className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-all duration-200 motion-reduce:transition-none ${
									menuOpen
										? "top-0 opacity-0"
										: "top-[-0.4rem]"
								}`}
							/>
							<span
								className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-all duration-200 motion-reduce:transition-none ${
									menuOpen
										? "top-0 rotate-90"
										: "top-[0.4rem]"
								}`}
							/>
						</span>
					</button>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;
