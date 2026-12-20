import { useState, useEffect, useRef } from "react";
import { Link, scroller } from "react-scroll";
import {
	FaHome,
	FaUser,
	FaLaptopCode,
	FaFolderOpen,
	FaSun,
	FaMoon,
} from "react-icons/fa";
import logo from "../../assets/p logo.png";
import contact from "../../assets/contact.png";
import { useTheme } from "../../hooks/useTheme";

// Order page ke sections ke order jaisa rakho (Intro, About, Skills, Projects)
const navItems = [
	{ to: "intro", label: "Home", icon: FaHome },
	{ to: "skills", label: "Skills", icon: FaLaptopCode },
	{ to: "projects", label: "Projects", icon: FaFolderOpen },
	{ to: "about", label: "About", icon: FaUser },
];

const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const toggleRef = useRef(null);
	const menuRef = useRef(null);
	const { theme, toggleTheme } = useTheme();
	const isDark = theme === "dark";

	const goToContact = () => {
		setMenuOpen(false);
		scroller.scrollTo("contact", {
			smooth: true,
			duration: 500,
			offset: -80,
		});
	};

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

	const menuClassName = `absolute right-4 top-[calc(100%_+_0.5rem)] z-20 flex w-[min(18rem,calc(100vw_-_2rem))] flex-col items-stretch gap-[0.45rem] rounded-2xl border border-border bg-surface-raised p-[0.6rem] shadow-menu backdrop-blur-[16px] motion-reduce:animate-none ${
		menuOpen ? "flex animate-menu-enter" : "hidden"
	} md:static md:z-auto md:grid md:w-auto md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-[clamp(1rem,2.5vw,2rem)] md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none md:animate-none`;

	// flex + gap-2.5 icon aur text ko ek line me rakhta hai
	const menuLinkClassName =
		"cursor-pointer relative flex w-full items-center gap-2.5 rounded-[0.7rem] px-4 py-[0.85rem] text-base font-medium text-text-muted transition-colors duration-200 hover:bg-surface-link-hover hover:text-text focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] md:inline-flex md:w-auto md:rounded-[0.65rem] md:px-[0.85rem] md:py-3 md:text-[0.95rem] md:hover:bg-transparent md:after:absolute md:after:bottom-[0.4rem] md:after:left-[0.85rem] md:after:right-[0.85rem] md:after:h-0.5 md:after:origin-center md:after:scale-x-0 md:after:rounded-full md:after:bg-accent md:after:content-[''] md:after:transition-transform md:after:duration-200 md:hover:after:scale-x-100 md:focus-visible:after:scale-x-100";

	// "!" end me lagane se ye classes base classes ko override karti hain (Tailwind v4)
	const activeLinkClassName =
		"text-accent! bg-accent/10 md:bg-transparent md:after:scale-x-100!";

	const contactButtonClassName =
		"cursor-pointer mt-[0.15rem] inline-flex min-h-[2.8rem] w-full items-center justify-center gap-[0.6rem] rounded-full border border-accent-border bg-accent px-[1.15rem] py-[0.7rem] [font:inherit] text-[0.9rem] font-bold text-accent-contrast transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-accent-hover active:translate-y-0 focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none max-[22rem]:min-h-[2.65rem] max-[22rem]:px-3 max-[22rem]:py-[0.6rem] max-[22rem]:text-[0.82rem] md:mt-0 md:min-h-[2.9rem] md:w-auto md:px-[1.15rem] md:py-[0.7rem] md:text-[0.9rem]";

	const controlButtonClassName =
		"cursor-pointer inline-flex h-[2.8rem] w-[2.8rem] items-center justify-center rounded-[0.85rem] border border-border-strong bg-surface-control text-text-control transition-colors duration-200 hover:border-accent hover:bg-surface-control-hover hover:text-accent-hover focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none max-[22rem]:h-[2.65rem] max-[22rem]:w-[2.65rem]";

	return (
		<nav className="sticky top-0 z-10 grid min-h-16 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-accent-border bg-surface px-3 py-2 shadow-navbar backdrop-blur-lg md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-[clamp(1rem,2.5vw,2rem)] md:px-[clamp(1.25rem,5vw,5rem)]">
			{/* Logo */}
			<div>
				<Link to="intro" smooth duration={500} offset={-80}>
					<img
						src={logo}
						alt="Home"
						className="cursor-pointer h-14 w-14 object-contain drop-shadow-logo max-[22rem]:h-12 max-[22rem]:w-12 md:h-17 md:w-17"
					/>
				</Link>
			</div>

			{/* Links + Contact */}
			<div
				ref={menuRef}
				className={menuClassName}
				id="primary-navigation">
				<div className="flex w-full flex-col items-stretch gap-[0.15rem] md:min-w-0 md:flex-row md:items-center md:justify-center md:gap-1">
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
						className="h-[1.1rem] w-[1.1rem] object-contain max-[22rem]:h-4 max-[22rem]:w-4"
					/>
					Contact Me
				</button>
			</div>

			{/* Right side: theme toggle + hamburger */}
			<div className="flex items-center gap-2">
				<button
					className={controlButtonClassName}
					type="button"
					onClick={toggleTheme}
					aria-label={
						isDark ? "Switch to light mode" : "Switch to dark mode"
					}>
					<span className="relative block h-5 w-5" aria-hidden="true">
						<FaSun
							className={`absolute inset-0 h-5 w-5 text-amber-400 transition-all duration-300 motion-reduce:transition-none ${
								isDark
									? "rotate-0 scale-100 opacity-100"
									: "rotate-90 scale-0 opacity-0"
							}`}
						/>
						<FaMoon
							className={`absolute inset-0 h-5 w-5 text-indigo-500 transition-all duration-300 motion-reduce:transition-none ${
								isDark
									? "-rotate-90 scale-0 opacity-0"
									: "rotate-0 scale-100 opacity-100"
							}`}
						/>
					</span>
				</button>

				<button
					ref={toggleRef}
					className={`${controlButtonClassName} md:hidden`}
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
								menuOpen ? "top-0 opacity-0" : "top-[-0.4rem]"
							}`}
						/>
						<span
							className={`absolute left-0 block h-0.5 w-full rounded-full bg-current transition-all duration-200 motion-reduce:transition-none ${
								menuOpen ? "top-0 rotate-90" : "top-[0.4rem]"
							}`}
						/>
					</span>
				</button>
			</div>
		</nav>
	);
};

export default Navbar;
