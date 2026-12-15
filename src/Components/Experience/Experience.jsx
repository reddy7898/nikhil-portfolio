import { TbBuildingSkyscraper } from "react-icons/tb";
import { FaGraduationCap } from "react-icons/fa";
import SectionHeading from "../SectionHeading";
import { education, experience } from "../../data/portfolio";

const Dot = ({ Icon }) => (
  <span className="absolute -left-[2.85rem] top-5 flex h-7 w-7 items-center justify-center rounded-full bg-green-500 text-black">
    <Icon size={15} aria-hidden="true" />
  </span>
);

const Experience = () => (
  <section id="experience" className="mx-auto max-w-6xl px-6 py-20">
    <SectionHeading eyebrow="Where I've worked" title="Experience" />
    <ol className="relative ml-3 space-y-8 border-l border-green-400/30 pl-8">
      {experience.map(({ company, client, role, period, location, points, tech = [] }) => (
        <li key={company} className="relative">
          <Dot Icon={TbBuildingSkyscraper} />
          <article className="rounded-xl bg-slate-950/50 p-5 md:p-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold md:text-xl">{role}</h3>
              <span className="text-sm text-gray-400">{period}</span>
            </div>
            <p className="text-sm text-green-400">
              {company}
              {client && <span className="text-gray-400"> · {client}</span>}
            </p>
            {location && <p className="text-xs text-gray-500">{location}</p>}

            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-gray-300">
              {points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>

            {tech.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
                {tech.map((t) => (
                  <li key={t} className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-green-300">
                    {t}
                  </li>
                ))}
              </ul>
            )}
          </article>
        </li>
      ))}

      <li className="relative">
        <Dot Icon={FaGraduationCap} />
        <article className="rounded-xl bg-slate-950/50 p-5 md:p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold md:text-xl">{education.degree}</h3>
            <span className="text-sm text-gray-400">{education.year}</span>
          </div>
          <p className="text-sm text-green-400">{education.school}</p>
        </article>
      </li>
    </ol>
  </section>
);

export default Experience;
