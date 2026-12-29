import { useState } from "react";
import {
	FaPaperPlane,
	FaSpinner,
	FaCheckCircle,
	FaExclamationCircle,
} from "react-icons/fa";
import { contactInfo, socials } from "../../data/contact";

const inputClassName =
	"w-full rounded-xl border border-accent-border/40 bg-text/[0.03] px-4 py-3 font-mono text-sm text-text placeholder:text-text-muted/60 transition-[border-color,box-shadow,background-color] duration-200 ease-out hover:border-accent/70 hover:bg-accent/5 focus:border-accent focus:shadow-[0_0_16px_-8px_var(--color-accent)] focus:outline-none focus:ring-2 focus:ring-accent/30";

const labelClassName =
	"mb-2 block font-mono text-xs uppercase tracking-[0.12em] text-text-muted";

const Contact = () => {
	const [status, setStatus] = useState("idle");

	const handleSubmit = async (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		setStatus("sending");

		const formData = new FormData(form);
		formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);
		formData.append("from_name", "Portfolio Contact Form");

		try {
			const res = await fetch("https://api.web3forms.com/submit", {
				method: "POST",
				body: formData,
			});
			const data = await res.json();

			if (data.success) {
				setStatus("success");
				form.reset();
			} else {
				setStatus("error");
			}
		} catch {
			setStatus("error");
		}
	};

	return (
		<section
			id="contact"
			className="mx-auto w-[calc(100%-3rem)] max-w-300 py-[clamp(3rem,7vw,6rem)] max-md:w-[calc(100%-2.5rem)] max-[30rem]:w-[calc(100%-2rem)]">
			<div className="mb-[clamp(2rem,5vw,3.5rem)] max-w-2xl max-md:mx-auto max-md:text-center">
				<span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
					Get in touch
				</span>
				<h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em]">
					Let's <span className="bg-linear-to-r from-ring-cyan via-accent to-ring-pink bg-clip-text text-transparent">
						Work Together
					</span>
				</h2>
				<p className="mt-4 max-w-152 font-mono text-[clamp(0.95rem,1.4vw,1.05rem)] leading-[1.8] text-text-muted max-md:mx-auto">
					Have a project, a question, or just want to say hi? Send a
					message and I'll get back to you soon.
				</p>
			</div>

			<div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(2rem,5vw,4rem)] max-md:grid-cols-1">
				{/* Left: info + social links  */}
				<div>
					<ul className="grid gap-4">
						{contactInfo.map(
							({ label, value, href, icon: Icon, color }) => {
								const Wrapper = href ? "a" : "div";
								const linkProps = href
									? {
											href,
											target: href.startsWith("http")
												? "_blank"
												: undefined,
											rel: "noreferrer",
										}
									: {};

								return (
									<li key={label}>
										<Wrapper
											{...linkProps}
											style={{ "--brand": color }}
											className={`group flex items-center gap-4 rounded-2xl border border-accent-border/40 bg-text/2 p-4 transition-all duration-300 ease-out motion-reduce:transition-none ${
												href
													? "cursor-pointer hover:-translate-y-0.5 hover:border-accent/70 hover:bg-accent/5 hover:shadow-[0_8px_24px_-16px_var(--color-accent)]"
													: ""
											}`}>
											<span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-text/6 text-(--brand) transition-all duration-300 ease-out group-hover:scale-105 group-hover:bg-(--brand) group-hover:text-white">
												<Icon
													aria-hidden="true"
													className="h-5 w-5"
												/>
											</span>
											<span className="min-w-0">
												<span className="block font-mono text-xs uppercase tracking-[0.12em] text-text-muted">
													{label}
												</span>
												<span className="block truncate font-bold">
													{value}
												</span>
											</span>
										</Wrapper>
									</li>
								);
							},
						)}
					</ul>

					{/* Socials */}
					<div className="mt-8 max-md:text-center">
						<p className="mb-4 font-mono text-xs uppercase tracking-[0.12em] text-text-muted">
							Find me on
						</p>
						<ul className="flex flex-wrap gap-3 max-md:justify-center">
							{socials
								.filter((s) => s.href)
								.map(({ name, href, icon: Icon, color }) => (
									<li key={name} className="group">
										<a
											href={href}
											target="_blank"
											rel="noreferrer"
											aria-label={name}
											title={name}
											style={{ "--brand": color }}
											className="grid h-12 w-12 cursor-pointer place-items-center rounded-full border border-accent-border/40 bg-text/3 text-(--brand) transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:scale-110 group-hover:border-(--brand) group-hover:bg-(--brand) group-hover:text-white group-hover:shadow-[0_10px_24px_-8px_var(--brand)] focus-visible:outline-2 focus-visible:outline-focus focus-visible:outline-offset-[3px] motion-reduce:transition-none">
											<Icon
												aria-hidden="true"
												className="h-5 w-5 transition-all duration-300 ease-out group-hover:rotate-12"
											/>
										</a>
									</li>
								))}
						</ul>
					</div>
				</div>

				{/* Right: form */}
				<form
					onSubmit={handleSubmit}
					className="rounded-2xl border border-accent-border/40 bg-text/2 p-[clamp(1.25rem,3vw,2rem)] transition-all duration-500 ease-out hover:border-accent hover:shadow-[0_0_45px_-12px_var(--color-accent)] focus-within:border-accent/70">
					<div className="grid gap-5">
						<div className="grid gap-5 sm:grid-cols-2">
							<div>
								<label
									htmlFor="name"
									className={labelClassName}>
									Name
								</label>
								<input
									id="name"
									name="name"
									type="text"
									required
									autoComplete="name"
									placeholder="Your name"
									className={inputClassName}
								/>
							</div>
							<div>
								<label
									htmlFor="email"
									className={labelClassName}>
									Email
								</label>
								<input
									id="email"
									name="email"
									type="email"
									required
									autoComplete="email"
									placeholder="you@example.com"
									className={inputClassName}
								/>
							</div>
						</div>

						<div>
							<label htmlFor="subject" className={labelClassName}>
								Subject
							</label>
							<input
								id="subject"
								name="subject"
								type="text"
								required
								placeholder="What's this about?"
								className={inputClassName}
							/>
						</div>

						<div>
							<label htmlFor="message" className={labelClassName}>
								Message
							</label>
							<textarea
								id="message"
								name="message"
								required
								rows={5}
								placeholder="Tell me a bit about your project..."
								className={`${inputClassName} resize-y`}
							/>
						</div>

						{/* Spam honeypot: users ko dikhta nahi, bots bhar dete hain */}
						<input
							type="checkbox"
							name="botcheck"
							className="hidden"
							tabIndex={-1}
							autoComplete="off"
						/>

						<button
							type="submit"
							disabled={status === "sending"}
							className="group relative overflow-hidden cursor-pointer inline-flex min-h-13 items-center justify-center gap-3 rounded-full border border-accent-border bg-accent px-6 py-3 [font:inherit] font-bold text-accent-contrast transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-[0_10px_28px_-10px_var(--color-accent)] active:translate-y-0 focus-visible:outline-3 focus-visible:outline-page-text focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 motion-reduce:transition-none">
							<span
								aria-hidden="true"
								className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full group-disabled:hidden"
							/>
							{status === "sending" ? (
								<>
									<FaSpinner
										aria-hidden="true"
										className="h-4 w-4 animate-spin motion-reduce:animate-none"
									/>
									Sending...
								</>
							) : (
								<>
									<FaPaperPlane
										aria-hidden="true"
										className="h-4 w-4 transition-all duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
									/>
									Send Message
								</>
							)}
						</button>

						{/* Status message */}
						<div role="status" aria-live="polite">
							{status === "success" && (
								<p className="flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 font-mono text-sm text-emerald-500">
									<FaCheckCircle
										aria-hidden="true"
										className="h-4 w-4 shrink-0"
									/>
									Message sent! I'll reply to you soon.
								</p>
							)}
							{status === "error" && (
								<p className="flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 font-mono text-sm text-red-500">
									<FaExclamationCircle
										aria-hidden="true"
										className="h-4 w-4 shrink-0"
									/>
									Something went wrong. Please try again or
									email me directly.
								</p>
							)}
						</div>
					</div>
				</form>
			</div>
		</section>
	);
};

export default Contact;