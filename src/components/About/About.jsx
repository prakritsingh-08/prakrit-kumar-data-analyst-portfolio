// src/components/sections/About.jsx
import { about } from "../../data/about";

const About = () => {
  return (
    <section
      id="about"
      className="mx-auto w-[calc(100%-3rem)] max-w-300 py-[clamp(3rem,7vw,6rem)] max-md:w-[calc(100%-2.5rem)] max-[30rem]:w-[calc(100%-2rem)]"
    >
      <div className="grid grid-cols-[minmax(14rem,0.7fr)_minmax(0,1.3fr)] items-center gap-[clamp(2rem,6vw,5rem)] max-md:grid-cols-1 max-md:gap-10">
        {/* Photo */}
        <div className="relative mx-auto w-[min(100%,22rem)] max-md:w-[min(70vw,20rem)]">
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-3xl border border-accent-border/40"
          />
          <img
            src={about.image}
            alt="Portrait"
            loading="lazy"
            className="relative aspect-4/5 w-full rounded-2xl object-cover"
          />
        </div>

        {/* Text */}
        <div className="max-md:text-center">
          <span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
            About me
          </span>
          <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em]">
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
              <li
                key={stat.label}
                className="rounded-2xl border border-accent-border/40 bg-surface-card px-3 py-4 text-center"
              >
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
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-left max-[30rem]:grid-cols-1">
            {about.details.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-xs uppercase tracking-[0.12em] text-text-muted">
                  {item.label}
                </dt>
                <dd className="mt-1 font-bold">{item.value}</dd>
              </div>
            ))}
          </dl>

          {/* CV button */}
          {about.cv && (
            <a
              href={about.cv}
              download
              className="mt-8 inline-flex min-h-13 items-center justify-center rounded-full border border-accent-border bg-accent px-6 py-3 font-bold text-accent-contrast transition-[transform,background-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:bg-accent-hover hover:shadow-accent-hover active:translate-y-0 focus-visible:outline-3 focus-visible:outline-page-text focus-visible:outline-offset-4 motion-reduce:transition-none"
            >
              Download CV
            </a>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;