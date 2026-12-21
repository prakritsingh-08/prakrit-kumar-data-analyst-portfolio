// src/components/sections/Projects.jsx
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { projects } from "../../data/projects";

const Projects = () => {
	return (
		<section
			id="projects"
			className="mx-auto w-[calc(100%-3rem)] max-w-300 py-[clamp(3rem,7vw,6rem)] max-md:w-[calc(100%-2.5rem)] max-[30rem]:w-[calc(100%-2rem)]">
			{/* Header */}
			<div className="mb-[clamp(2rem,5vw,3.5rem)] max-w-2xl max-md:mx-auto max-md:text-center">
				<span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
					My work
				</span>
				<h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em]">
					Featured <span className="text-accent">Projects</span>
				</h2>
				<p className="mt-4 max-w-152 font-mono text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.8] text-text-muted max-md:mx-auto">
					A few projects where I turned raw data into dashboards and
					insights.
				</p>
			</div>

			{/* Grid */}
			<ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{projects.map((project) => (
					<li
						key={project.title}
						className="group flex flex-col overflow-hidden rounded-2xl border border-accent-border/40 bg-surface-card transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-accent-border hover:bg-surface-card-hover motion-reduce:transition-none">
						{/* Image */}
						<div className="aspect-video w-full overflow-hidden">
							{project.image ? (
								<img
									src={project.image}
									alt={`${project.title} preview`}
									loading="lazy"
									className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none"
								/>
							) : (
								<div
									aria-hidden="true"
									className="h-full w-full bg-[linear-gradient(135deg,var(--color-ring-cyan),var(--color-ring-indigo))] opacity-30"
								/>
							)}
						</div>

						{/* Body */}
						<div className="flex flex-1 flex-col p-5">
							<h3 className="text-[1.15rem] font-bold tracking-[-0.01em]">
								{project.title}
							</h3>
							<p className="mt-2 flex-1 font-mono text-sm leading-[1.7] text-text-muted">
								{project.description}
							</p>

							{/* Tags */}
							<ul className="mt-4 flex flex-wrap gap-2">
								{project.tags.map((tag) => (
									<li
										key={tag}
										className="rounded-full border border-accent-border/40 px-3 py-1 font-mono text-xs text-accent">
										{tag}
									</li>
								))}
							</ul>

							{/* Links */}
							{(project.live || project.github) && (
								<div className="mt-5 flex items-center gap-4">
									{project.github && (
										<a
											href={project.github}
											target="_blank"
											rel="noreferrer"
											aria-label={`${project.title} source code`}
											className="inline-flex items-center gap-2 text-sm font-bold text-text-muted transition-colors hover:text-accent">
											<FaGithub className="h-4 w-4" />{" "}
											Code
										</a>
									)}
									{project.live && (
										<a
											href={project.live}
											target="_blank"
											rel="noreferrer"
											aria-label={`${project.title} live demo`}
											className="inline-flex items-center gap-2 text-sm font-bold text-text-muted transition-colors hover:text-accent">
											<FaExternalLinkAlt className="h-3.5 w-3.5" />{" "}
											Live
										</a>
									)}
								</div>
							)}
						</div>
					</li>
				))}
			</ul>
		</section>
	);
};

export default Projects;
