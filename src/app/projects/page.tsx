import ProjectCard from "./_components/ProjectCard";
import { projects } from "./projects";

export default function ProjectsPage() {
  return (
    <div className="min-h-[calc(100vh-140px)] bg-neutral-950 p-8 text-white">
      <h1 className="text-5xl font-bold tracking-tight">
        Projects 
      </h1>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {projects.map((project) => (
        <ProjectCard key={project.id} title={project.title} description={project.description} tags={project.tags} githubUrl={project.githubUrl} banner={project.banner}/>
      ))}
      </div>
    </div>
  );
}
