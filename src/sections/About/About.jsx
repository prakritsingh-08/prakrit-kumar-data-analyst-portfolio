import { about } from "../../data/about";

const tilt = (e) => {
	if (e.pointerType !== "mouse") return;
	const box = e.currentTarget.getBoundingClientRect();
	const x = (e.clientX - box.left) / box.width - 0.5;
	const y = (e.clientY - box.top) / box.height - 0.5;
	e.currentTarget.firstElementChild.style.transform = `rotateX(${-y * 18}deg) rotateY(${x * 18}deg) scale(1.04)`;
};

const reset = (e) => {
	e.currentTarget.firstElementChild.style.transform = "";
};

const card =
	"rounded-2xl border border-accent-border/40 bg-surface-card transition-all duration-300 hover:-translate-y-2 hover:border-accent hover:shadow-[0_12px_35px_-10px_var(--color-accent)] motion-reduce:transition-none";

const button =
	"inline-flex items-center justify-center rounded-full border border-accent-border px-6 py-3 font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_-8px_var(--color-accent)]";

const About = () => {
	return (
		<section
			id="about"
			className="mx-auto w-[calc(100%-3rem)] max-w-300 py-[clamp(3rem,7vw,6rem)] max-md:w-[calc(100%-2.5rem)] max-[30rem]:w-[calc(100%-2rem)]">
			<div className="grid grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] items-center gap-[clamp(2rem,6vw,5rem)] max-md:grid-cols-1 max-md:gap-10">
				{/* Photo */}
				<div
					onPointerMove={tilt}
					onPointerLeave={reset}
					className="group mx-auto w-[min(100%,22rem)] perspective-[900px] max-md:w-[min(70vw,20rem)]">
					<div className="relative transition-transform duration-200 ease-out transform-3d">
						<div
							aria-hidden="true"
							className="absolute -inset-1 rounded-3xl bg-linear-to-br from-ring-cyan via-accent to-ring-pink opacity-40 blur-lg transition-opacity duration-300 group-hover:opacity-90"
						/>
						<div className="relative overflow-hidden rounded-2xl border border-accent-border/60">
							<img src={about.image} alt="Portrait" loading="lazy" className="block h-auto w-full" />
							<div
								aria-hidden="true"
								className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
							/>
						</div>
					</div>
				</div>

				{/* Text */}
				<div className="max-md:text-center">
					<span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
						About me
					</span>
					<h2 className="bg-linear-to-r from-ring-cyan via-accent to-ring-pink bg-clip-text pb-1 text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-transparent">
						{about.heading}
					</h2>

					<div className="mt-5 space-y-4 font-mono text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.8] text-text-muted">
						{about.paragraphs.map((text, i) => (
							<p key={i}>{text}</p>
						))}
					</div>

					{/* Stats */}
					<ul className="mt-8 grid grid-cols-3 gap-4">
						{about.stats.map((stat) => (
							<li key={stat.label} className={`${card} px-3 py-4 text-center`}>
								<span className="block text-[clamp(1.5rem,3vw,2rem)] font-extrabold text-accent">
									{stat.value}
								</span>
								<span className="font-mono text-xs uppercase tracking-widest text-text-muted">
									{stat.label}
								</span>
							</li>
						))}
					</ul>

					{/* Details */}
					<dl className="mt-8 grid grid-cols-2 gap-4 text-left max-[30rem]:grid-cols-1">
						{about.details.map((item) => (
							<div key={item.label} className={`${card} px-4 py-3`}>
								<dt className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted">
									{item.label}
								</dt>
								<dd className="mt-1 break-words font-bold">{item.value}</dd>
							</div>
						))}
					</dl>

					{about.cv && (
						<a
							href={about.cv}
							target="_blank"
							rel="noreferrer"
							className={`${button} mt-8 bg-accent text-accent-contrast hover:bg-accent-hover`}>
							View CV
						</a>
					)}
				</div>
			</div>
		</section>
	);
};

export default About;