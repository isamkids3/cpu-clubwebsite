import ProjectCard from "./_components/ProjectCard";
import { projects } from "./projects";

export default function ProjectsPage() {
  return (
    <div className="p-8">
      <h1 className="text-5xl font-bold tracking-tight text-neutral-800 dark:text-neutral-100">
        Projects 
      </h1>
      {projects.map((project) => (
        <ProjectCard key={project.id} title={project.title} description={project.description} githubUrl={project.githubUrl}/>
      ))}
    </div>
  );
}
