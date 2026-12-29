import { FaCertificate, FaExternalLinkAlt } from "react-icons/fa";
import { certificates } from "../../data/certificates";

const Certificates = () => {
	return (
		<section
			id="certificates"
			className="mx-auto w-[calc(100%-3rem)] max-w-300 py-[clamp(3rem,7vw,6rem)] max-md:w-[calc(100%-2.5rem)] max-[30rem]:w-[calc(100%-2rem)]">
			<div className="mb-[clamp(2rem,5vw,3.5rem)] max-w-2xl max-md:mx-auto max-md:text-center">
				<span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
					Learning milestones
				</span>
				<h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em]">
					Certificates
				</h2>
			</div>

			<ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
				{certificates.map((certificate) => (
					<li key={certificate.title} className="group flex">
						<article className="flex w-full flex-col overflow-hidden rounded-2xl border border-accent-border/40 bg-surface-card transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:bg-surface-card-hover hover:shadow-[0_16px_40px_-24px_var(--color-accent)] motion-reduce:transition-none">
							<div className="grid aspect-[7/5] place-items-center overflow-hidden bg-surface-raised text-accent">
								{certificate.image ? (
									<img
										src={certificate.image}
										alt={`${certificate.title} certificate`}
										loading="lazy"
										className="h-full w-full object-contain transition-all duration-300 group-hover:scale-105 motion-reduce:transition-none"
									/>
								) : (
									<FaCertificate
										aria-hidden="true"
										className="h-12 w-12 opacity-70"
									/>
								)}
							</div>

							<div className="flex flex-1 flex-col p-5">
								<h3 className="text-[1.15rem] font-bold tracking-[-0.01em]">
									{certificate.title}
								</h3>
								<p className="mt-2 font-mono text-sm text-text-muted">
									{certificate.issuer}
								</p>
								<p className="mt-2 font-mono text-sm text-text-muted">
									{certificate.date}
								</p>
								{certificate.reference && (
									<p className="mt-2 font-mono text-xs text-text-muted">
										{certificate.reference}
									</p>
								)}

								{(certificate.link || certificate.image) && (
									<a
										href={certificate.link || certificate.image}
										target="_blank"
										rel="noreferrer"
										className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-accent-border px-4 py-2 text-sm font-bold text-accent transition-all duration-300 hover:-translate-y-0.5 hover:bg-accent hover:text-accent-contrast focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none">
										View
										<FaExternalLinkAlt
											aria-hidden="true"
											className="h-3 w-3"
										/>
									</a>
								)}
							</div>
						</article>
					</li>
				))}
			</ul>
		</section>
	);
};

export default Certificates;
