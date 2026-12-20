// import profile_pic from "../../assets/avatar.svg";
import profile_pic from "../../assets/prakrit.jpg";
import btnImg from "../../assets/hire-me.png";
import { Link } from "react-scroll";

const Intro = () => {
	return (
		<section
			id="intro"
			className="mx-auto grid min-h-[calc(100svh-5rem)] w-[calc(100%-3rem)] max-w-300 grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] items-center gap-[clamp(2rem,6vw,5rem)] py-[clamp(3rem,7vw,6rem)] max-md:min-h-0 max-md:w-[calc(100%-2.5rem)] max-md:grid-cols-1 max-md:gap-10 max-md:py-[clamp(3rem,9vw,5rem)] max-md:text-center max-[30rem]:w-[calc(100%-2rem)] max-[30rem]:gap-8">
			<div className="max-w-2xl max-md:mx-auto">
				<span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
					Hello,
				</span>
				<span className="block text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.08] tracking-[-0.045em] max-[30rem]:text-[clamp(2.25rem,12vw,3.25rem)]">
					I'm <span className="text-accent">Prakrit</span>
					<br />
					Data Analyst
				</span>
				<p className="mt-6 max-w-152 font-mono text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.8] text-text-muted max-md:mx-auto max-[30rem]:mt-4.5 max-[30rem]:text-[0.975rem]">
					I'm a data analyst who loves finding patterns in messy data.
					With Python, SQL, and Power BI, I build dashboards and
					reports that make complex data easy to understand.
					{/* Data Analyst skilled in Python, SQL, and Power BI, turning raw data into clear insights that support better business decisions. */}
					{/* I help businesses make sense of their data. From cleaning and analysis to interactive dashboards, I turn numbers into stories that drive action. */}
					{/* Turning data into decisions with Python, SQL, and Power BI. */}
				</p>
				<Link to="contact" smooth duration={500} offset={-80}>
					<button className="cursor-pointer mt-8 inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-accent-border bg-accent px-6 py-3 [font:inherit] font-bold text-accent-contrast transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-accent-hover active:translate-y-0 focus-visible:outline-3 focus-visible:outline-page-text focus-visible:outline-offset-4 motion-reduce:transition-none max-[30rem]:mt-6">
						<img
							src={btnImg}
							alt="Hire me"
							className="h-5 w-5 object-contain"
						/>
						<Link to="contact" smooth duration={500} offset={-80}>
							Hire Me
						</Link>
					</button>

					{/* <button className="btn">
						<img src={btnImg} alt="Hire me" />
						View CV
					</button> */}
				</Link>
			</div>
			<div className="relative grid aspect-square w-[min(100%,24rem)] place-items-center justify-self-end rounded-full p-[0.9rem] max-md:w-[min(70vw,22rem)] max-md:justify-self-center max-[30rem]:w-[min(68vw,18rem)]">
				<span
					aria-hidden="true"
					className="ring-mask pointer-events-none absolute inset-0 rounded-full [--ring-w:4px] bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-ring-cyan)_80deg,var(--color-ring-indigo)_200deg,transparent_300deg)] drop-shadow-[0_0_8px_var(--color-ring-cyan-glow)] animate-ring-spin motion-reduce:animate-none"
				/>

				<div className="relative grid aspect-square w-full place-items-center rounded-full p-[0.9rem]">
					<span
						aria-hidden="true"
						className="ring-mask pointer-events-none absolute inset-0 rounded-full [--ring-w:3px] bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-ring-violet)_70deg,var(--color-ring-pink)_180deg,transparent_280deg)] drop-shadow-[0_0_6px_var(--color-ring-violet-glow)] animate-ring-spin-reverse motion-reduce:animate-none"
					/>

					<img
						src={profile_pic}
						alt=""
						className="relative z-5 block aspect-square w-full rounded-full border border-profile-image bg-[radial-gradient(circle_at_35%_30%,var(--color-avatar-center)_0%,var(--color-avatar-edge)_72%)] object-cover shadow-profile-image"
					/>
				</div>
			</div>
		</section>
	);
};

export default Intro;
