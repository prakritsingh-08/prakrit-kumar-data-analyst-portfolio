// import profile_pic from "../../assets/prakrit.jpg";
import profile_pic from "../../assets/main_intro_pic.jpeg";
import btnImg from "../../assets/hire-me.png";
import { Link } from "react-scroll";

const button =
    "group relative inline-flex min-h-13 cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full border border-accent-border px-7 py-3 font-bold transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_-8px_var(--color-accent)] active:translate-y-0 motion-reduce:transition-none";

const shine =
    "pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full";

const badge =
    "absolute z-5 rounded-full border border-accent-border/60 bg-surface-card px-4 py-2 font-mono text-xs font-bold shadow-[0_0_20px_-4px_var(--color-accent)] transition-transform duration-300 hover:scale-115";

const Intro = () => {
    return (
        <section
            id="intro"
            className="mx-auto grid min-h-[calc(100svh-5rem)] w-[calc(100%-3rem)] max-w-300 grid-cols-[minmax(0,1.15fr)_minmax(16rem,0.85fr)] items-center gap-[clamp(2rem,6vw,5rem)] py-[clamp(3rem,7vw,6rem)] max-md:min-h-0 max-md:w-[calc(100%-2.5rem)] max-md:grid-cols-1 max-md:gap-10 max-md:py-[clamp(3rem,9vw,5rem)] max-md:text-center max-[30rem]:w-[calc(100%-2rem)] max-[30rem]:gap-8">
            <div className="max-w-2xl max-md:mx-auto">
                <span className="mb-3 block text-[clamp(1rem,1.8vw,1.25rem)] font-bold uppercase tracking-[0.14em] text-accent">
                    Hii,
                </span>
                <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[1.08] tracking-[-0.045em] max-[30rem]:text-[clamp(2.25rem,12vw,3.25rem)]">
                    I'm{" "}
                    <span className="bg-linear-to-r from-ring-cyan via-accent to-ring-pink bg-clip-text text-transparent">
                        Prakrit
                    </span>
                    <br />
                    Data Analyst
                </h1>
                <p className="mt-6 max-w-152 font-mono text-[clamp(1rem,1.5vw,1.125rem)] leading-[1.8] text-text-muted max-md:mx-auto max-[30rem]:mt-4.5 max-[30rem]:text-[0.975rem]">
                    I'm a data analyst who loves finding patterns in messy data.
                    With Python, SQL, and Power BI, I build dashboards and
                    reports that make complex data easy to understand.
                </p>

                <div className="mt-8 flex flex-wrap gap-4 max-md:justify-center">
                    <Link
                        to="contact"
                        href="#contact"
                        smooth
                        duration={500}
                        offset={-80}
                        className={`${button} bg-accent text-accent-contrast hover:bg-accent-hover`}>
                        <span aria-hidden="true" className={shine} />
                        <img
                            src={btnImg}
                            alt=""
                            className="h-5 w-5 object-contain transition-transform duration-300 group-hover:rotate-12 group-hover:scale-125"
                        />
                        <span>Let's Connect</span>
                    </Link>
                    <Link
                        to="projects"
                        href="#projects"
                        smooth
                        duration={500}
                        offset={-80}
                        className={`${button} hover:border-accent`}>
                        <span aria-hidden="true" className={shine} />
                        <span>View Projects</span>
                        <span
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-2">
                            →
                        </span>
                    </Link>
                </div>
            </div>

            <div className="group relative grid aspect-square w-[min(100%,24rem)] place-items-center justify-self-end rounded-full p-[0.9rem] max-md:w-[min(70vw,22rem)] max-md:justify-self-center max-[30rem]:w-[min(68vw,18rem)]">
                <span
                    aria-hidden="true"
                    className="absolute inset-6 rounded-full bg-linear-to-br from-ring-cyan via-accent to-ring-pink opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-70"
                />
                <span
                    aria-hidden="true"
                    className="ring-mask pointer-events-none absolute inset-0 rounded-full [--ring-w:4px] bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-ring-cyan)_80deg,var(--color-ring-indigo)_200deg,transparent_300deg)] drop-shadow-[0_0_8px_var(--color-ring-cyan-glow)] animate-ring-spin motion-reduce:animate-none"
                />

                <div className="relative grid aspect-square w-full place-items-center rounded-full p-[0.9rem]">
                    <span
                        aria-hidden="true"
                        className="ring-mask pointer-events-none absolute inset-0 rounded-full [--ring-w:3px] bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-ring-violet)_70deg,var(--color-ring-pink)_180deg,transparent_280deg)] drop-shadow-[0_0_6px_var(--color-ring-violet-glow)] animate-ring-spin-reverse motion-reduce:animate-none"
                    />

                    <div className="relative z-5 aspect-square w-full overflow-hidden rounded-full border border-profile-image shadow-profile-image">
                        <img
                            src={profile_pic}
                            alt="Prakrit"
                            className="h-full w-full bg-[radial-gradient(circle_at_35%_30%,var(--color-avatar-center)_0%,var(--color-avatar-edge)_72%)] object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                    </div>
                </div>

                <span
                    className={`${badge} left-0 top-8 animate-bounce [animation-duration:3s] motion-reduce:animate-none`}>
                    Python
                </span>
                <span
                    className={`${badge} right-0 top-1/2 animate-bounce [animation-delay:0.5s] [animation-duration:3.5s] motion-reduce:animate-none`}>
                    SQL
                </span>
                <span
                    className={`${badge} bottom-4 left-6 animate-bounce [animation-delay:1s] [animation-duration:4s] motion-reduce:animate-none`}>
                    Power BI
                </span>
            </div>
        </section>
    );
};

export default Intro;
