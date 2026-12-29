import { skills } from "../../data/skills.js";
import { useInView } from "../../hooks/useInView.js";

const Skills = () => {
	const [gridRef, inView] = useInView();

	return (
		<section
			id="skills"
			className="mx-auto w-[calc(100%-3rem)] max-w-300 py-[clamp(3rem,7vw,6rem)] max-md:w-[calc(100%-2.5rem)] max-[30rem]:w-[calc(100%-2rem)]">
			{/* Header */}
			<div className="mb-[clamp(2rem,5vw,3.5rem)] max-w-2xl max-md:mx-auto max-md:text-center">
				<span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
					What I work with
				</span>
				<h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em]">
					Skills &amp;{" "}
					<span className="bg-linear-to-r from-ring-cyan via-accent to-ring-pink bg-clip-text text-transparent">
						Tools
					</span>
				</h2>
				<p className="mt-4 max-w-152 font-mono text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.8] text-text-muted max-md:mx-auto">
					The languages, libraries, and tools I use to turn raw data
					into clear, decision-ready insights.
				</p>
			</div>

			{/* Grid */}
			<ul
				ref={gridRef}
				className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{skills.map((skill, i) => {
					const Icon = skill.icon;
					return (
						// li static rehta hai, andar ka card uthta hai (edge pe jhatka nahi)
						<li
							key={skill.name}
							className="group flex"
							style={{ "--brand": skill.color }}>
							<div className="relative w-full overflow-hidden rounded-2xl border border-accent-border/40 bg-surface-card p-4 transition-all duration-500 ease-out group-hover:-translate-y-1.5 group-hover:border-(--brand) group-hover:bg-surface-card-hover group-hover:shadow-[0_18px_40px_-20px_var(--brand)] motion-reduce:transition-none">
								<div
									aria-hidden="true"
									className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/10 to-transparent transition-all duration-700 ease-out group-hover:translate-x-full"
								/>

								<div className="flex items-center justify-between gap-3">
									<div className="flex min-w-0 items-center gap-3.5">
										{Icon && (
											<span
												className="grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-all duration-300 ease-out group-hover:-rotate-6 group-hover:scale-115"
												style={{ backgroundColor: `${skill.color}1f` }}>
												<Icon
													aria-hidden="true"
													className="h-6 w-6"
													style={{ color: skill.color }}
												/>
											</span>
										)}
										<h3 className="text-[1.05rem] font-bold tracking-[-0.01em]">
											{skill.name}
										</h3>
									</div>
									<span className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted max-[30rem]:hidden">
										{skill.category}
									</span>
								</div>

								<div className="mt-4 flex items-center gap-3">
									<div
										className="h-1.5 flex-1 overflow-hidden rounded-full bg-progress-track"
										role="progressbar"
										aria-valuenow={skill.level}
										aria-valuemin={0}
										aria-valuemax={100}
										aria-label={`${skill.name} proficiency`}>
										<div
											className="h-full rounded-full transition-[width] duration-1000 ease-out group-hover:shadow-[0_0_10px_var(--brand)] motion-reduce:transition-none"
											style={{
												width: inView ? `${skill.level}%` : "0%",
												transitionDelay: `${i * 100}ms`,
												backgroundColor: skill.color,
											}}
										/>
									</div>
									<span className="w-9 text-right font-mono text-xs text-text-muted transition-colors duration-300 group-hover:text-text">
										{skill.level}%
									</span>
								</div>
							</div>
						</li>
					);
				})}
			</ul>
		</section>
	);
};

export default Skills;