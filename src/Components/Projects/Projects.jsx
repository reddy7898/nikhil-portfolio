import ProjectCard from "./ProjectCard";
import SectionHeading from "../SectionHeading";
import { projects } from "../../data/portfolio";

const Projects = () => (
  <section id="projects" className="mx-auto max-w-6xl px-6 py-20">
    <SectionHeading eyebrow="What I've built" title="Projects" />
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.title} {...project} />
      ))}
    </div>
  </section>
);

export default Projects;
