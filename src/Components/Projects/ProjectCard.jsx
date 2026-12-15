import { FiExternalLink } from "react-icons/fi";

const initials = (title) =>
  title
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const ProjectCard = ({ title, org, period, description, link, linkLabel = "View", tech = [] }) => (
  <article className="flex flex-col overflow-hidden rounded-2xl bg-[#0c0e19] shadow-xl shadow-slate-900 transition hover:-translate-y-1">
    <div className="flex h-40 items-center justify-center bg-white/5 p-6">
      <span
        aria-hidden="true"
        className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-emerald-700 text-2xl font-extrabold text-black"
      >
        {initials(title)}
      </span>
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="text-xl font-bold">{title}</h3>
      {(org || period) && (
        <p className="mt-1 text-xs text-gray-400">
          {org}
          {org && period && " · "}
          {period}
        </p>
      )}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-300">{description}</p>

      {tech.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tech stack">
          {tech.map((t) => (
            <li key={t} className="rounded-full bg-slate-800 px-2.5 py-1 text-xs text-green-300">
              {t}
            </li>
          ))}
        </ul>
      )}

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-[#465697] px-4 py-2 text-sm font-semibold transition hover:opacity-90"
        >
          {linkLabel} <FiExternalLink aria-hidden="true" />
        </a>
      )}
    </div>
  </article>
);

export default ProjectCard;
