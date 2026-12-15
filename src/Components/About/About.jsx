import AboutImg from "../../assets/about.webp";
import { IoArrowForward } from "react-icons/io5";
import SectionHeading from "../SectionHeading";
import { aboutItems } from "../../data/portfolio";

const About = () => (
  <section id="about" className="mx-auto max-w-6xl px-6 py-20">
    <div className="rounded-2xl bg-black/30 p-8 shadow-xl md:p-12">
      <SectionHeading eyebrow="Who I am" title="About" />
      <div className="flex flex-col items-center gap-10 md:flex-row">
        <img
          src={AboutImg}
          alt="Developer working at a desk"
          width="640"
          height="640"
          loading="lazy"
          className="h-auto w-64 md:w-80"
        />
        <ul className="flex-1 space-y-6">
          {aboutItems.map(({ title, text }) => (
            <li key={title} className="flex gap-3">
              <IoArrowForward size={26} className="mt-1 shrink-0 text-green-400" aria-hidden="true" />
              <div>
                <h3 className="text-xl font-semibold md:text-2xl">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-300 md:text-base">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default About;
