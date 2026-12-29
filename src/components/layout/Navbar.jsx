import { useState, useEffect, useRef } from "react";
import { Link, scroller } from "react-scroll";
import {
	FaHome,
	FaUser,
	FaLaptopCode,
	FaFolderOpen,
	FaSun,
	FaMoon,
	FaPaperPlane,
} from "react-icons/fa";
import { useTheme, THEMES } from "../../hooks/useTheme";
import Logo from "../ui/Logo";

const navItems = [
	{ to: "intro", label: "Home", icon: FaHome },
	{ to: "skills", label: "Skills", icon: FaLaptopCode },
	{ to: "projects", label: "Projects", icon: FaFolderOpen },
	{ to: "about", label: "About", icon: FaUser },
];

const themeIcons = {
	"lavender-dark": { Icon: FaMoon, color: "text-accent" },
	"lavender-light": { Icon: FaSun, color: "text-accent" },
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
		"group cursor-pointer relative flex w-full items-center gap-2.5 rounded-[0.7rem] px-4 py-[0.85rem] text-base font-medium text-text-muted transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent/10 hover:text-text hover:shadow-[0_8px_22px_-10px_var(--color-accent)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] lg:inline-flex lg:w-auto lg:rounded-full lg:px-3 lg:py-3 lg:text-[0.9rem] lg:after:absolute lg:after:bottom-[0.3rem] lg:after:left-4 lg:after:right-4 lg:after:h-0.5 lg:after:origin-center lg:after:scale-x-0 lg:after:rounded-full lg:after:bg-linear-to-r lg:after:from-ring-cyan lg:after:via-accent lg:after:to-ring-pink lg:after:content-[''] lg:after:transition-transform lg:after:duration-300 lg:hover:after:scale-x-100 lg:focus-visible:after:scale-x-100 xl:px-4 xl:text-[0.95rem] 2xl:text-base";

	const activeLinkClassName =
		"text-accent! bg-accent/10 lg:after:scale-x-100!";

	const contactButtonClassName =
		"group relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/40 before:to-transparent before:transition-transform before:duration-700 before:content-[''] hover:before:translate-x-full cursor-pointer mt-[0.15rem] inline-flex min-h-[2.8rem] w-full items-center justify-center gap-[0.6rem] rounded-full border border-accent-border bg-accent px-[1.15rem] py-[0.7rem] [font:inherit] text-[0.9rem] font-bold text-accent-contrast transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_30px_-8px_var(--color-accent)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none lg:mt-0 lg:min-h-[2.9rem] lg:w-auto lg:px-[1.15rem] lg:py-[0.7rem] 2xl:min-h-[3.1rem] 2xl:px-6 2xl:text-base";

	const controlButtonClassName =
		"cursor-pointer inline-flex h-[2.65rem] w-[2.65rem] items-center justify-center rounded-[0.85rem] border border-border-strong bg-surface-control text-text-control transition-all duration-300 hover:border-accent hover:bg-surface-control-hover hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none sm:h-[2.8rem] sm:w-[2.8rem] 2xl:h-[3rem] 2xl:w-[3rem]";

	return (
		<nav className="sticky top-0 z-10 w-full border-b border-accent-border bg-surface/60 shadow-navbar backdrop-blur-md backdrop-saturate-150">
			{/* Andar ka container: bade screen pe content center + max width */}
			<div className="mx-auto grid min-h-16 w-full max-w-360 grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-3 py-2 sm:px-6 lg:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-[clamp(1rem,2.5vw,2rem)] lg:px-[clamp(1.25rem,4vw,4rem)] 2xl:min-h-20">
				{/* Logo */}
				<div>
					<Link to="intro" smooth duration={500} offset={-80}>
						<Logo className="rounded-2xl cursor-pointer h-12 w-12 object-contain drop-shadow-logo sm:h-14 sm:w-14 lg:h-17 lg:w-17 2xl:h-20 2xl:w-20" />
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
									className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-125"
								/>
								{label}
							</Link>
						))}
					</div>
					<button
						className={contactButtonClassName}
						type="button"
						onClick={goToContact}>
						<FaPaperPlane
							aria-hidden="true"
							className="h-[1.1rem] w-[1.1rem] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
						/>
						Contact Me
					</button>
				</div>

				{/* Right side: theme switcher + hamburger */}
				<div className="flex items-center gap-2 sm:gap-3">
					<button
						className={`${controlButtonClassName} hover:rotate-12 hover:scale-110 hover:shadow-[0_0_18px_-2px_var(--color-accent)]`}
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
			<span
				aria-hidden="true"
				className="pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-linear-to-r from-transparent via-accent to-transparent"
			/>
		</nav>
	);
};

export default Navbar;