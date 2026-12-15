import avatarImg from "../../assets/portfolio-image.webp";
import useTypewriter from "../../hooks/useTypewriter";
import { CAREER_START_YEAR, profile } from "../../data/portfolio";

const yearsOfExperience = new Date().getFullYear() - CAREER_START_YEAR;

const Home = () => {
  const role = useTypewriter(profile.roles);

  return (
    <section
      id="home"
      className="relative bg-gradient-to-br from-black via-gray-900 to-green-950"
    >
      <div className="mx-auto flex min-h-[min(100svh,56rem)] max-w-6xl flex-col-reverse items-center justify-center gap-10 px-6 pt-24 pb-12 md:flex-row md:justify-between">
        <div className="w-full min-w-0 text-center md:w-1/2 md:text-left">
          <p className="text-lg text-gray-300">Hi, I&apos;m</p>
          <h1 className="mt-1 text-4xl font-extrabold tracking-tight md:text-6xl">
            {profile.name}
          </h1>
          <p
            className="mt-4 min-h-[2.5rem] text-2xl font-semibold text-green-400 md:text-3xl"
            aria-label={profile.roles.join(", ")}
          >
            <span aria-hidden="true">{role}</span>
            <span className="caret" aria-hidden="true" />
          </p>
          <p className="mt-4 text-gray-400 md:text-lg">{profile.summary}</p>
          <p className="mt-2 text-sm text-gray-400">
            <span className="font-semibold text-white">{yearsOfExperience}+ years</span> of
            professional experience
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4 md:justify-start">
            <a
              href="#contact"
              className="rounded-full bg-green-500 px-6 py-2.5 font-semibold text-black shadow transition hover:scale-105 hover:bg-green-400"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="rounded-full border border-white/20 px-6 py-2.5 font-semibold transition hover:border-green-400 hover:text-green-400"
            >
              View Projects
            </a>
          </div>
        </div>

        <div className="flex justify-center md:w-1/2">
          <img
            src={avatarImg}
            alt={`Illustration of ${profile.name}`}
            width="700"
            height="1050"
            fetchPriority="high"
            className="h-auto w-56 rounded-2xl shadow-2xl shadow-green-950/50 md:w-80"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;
