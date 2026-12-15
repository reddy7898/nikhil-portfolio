import { FaReact, FaAws } from "react-icons/fa";
import {
  SiPhp,
  SiLaravel,
  SiSymfony,
  SiTypescript,
  SiJavascript,
  SiVuedotjs,
  SiTailwindcss,
  SiGraphql,
  SiMysql,
  SiPostgresql,
  SiMongodb,
  SiRedis,
  SiDocker,
  SiGooglecloud,
  SiGithubactions,
  SiClaude,
} from "react-icons/si";
import SectionHeading from "../SectionHeading";

// Official brand colours for each technology.
const skills = [
  { name: "PHP", Icon: SiPhp, color: "#777BB4" },
  { name: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
  { name: "Symfony", Icon: SiSymfony, color: "#FFFFFF" },
  { name: "React", Icon: FaReact, color: "#61DAFB" },
  { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
  { name: "Vue.js", Icon: SiVuedotjs, color: "#4FC08D" },
  { name: "Tailwind", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
  { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  { name: "Redis", Icon: SiRedis, color: "#FF4438" },
  { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { name: "Google Cloud", Icon: SiGooglecloud, color: "#4285F4" },
  { name: "AWS", Icon: FaAws, color: "#FF9900" },
  { name: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
  { name: "Claude Code", Icon: SiClaude, color: "#D97757" },
];

const Skills = () => (
  <section id="skills" className="mx-auto max-w-6xl px-6 py-20">
    <SectionHeading eyebrow="What I work with" title="Skills" />
    <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 md:grid-cols-6">
      {skills.map(({ name, Icon, color }) => (
        <li
          key={name}
          className="flex flex-col items-center gap-2 rounded-2xl bg-zinc-950 p-3 text-center transition hover:-translate-y-1 hover:bg-zinc-900 sm:p-4"
        >
          <Icon size={36} color={color} aria-hidden="true" />
          <span className="text-xs text-gray-300 md:text-sm">{name}</span>
        </li>
      ))}
    </ul>
  </section>
);

export default Skills;
