import ProjectCard from "./_components/ProjectCard";
import Hero from "./_components/Hero";
import SubmitCta from "./_components/SubmitCta";
import { projects } from "./projects";
import { play } from "./fonts";
import { zenDots } from "./fonts";

export default function ProjectsPage() {
  return (
    <div className={`${play.className} min-h-[calc(100vh-140px)] bg-neutral-950 p-8 text-white`}>
      <div>
        <Hero />
      </div>
      <div className="p-5">
        <h2 className={`${zenDots.className} text-3xl tracking-tight`}>CLUB PROJECTS // OFFICIAL BUILDS</h2>
        <p className="mt-4">Flagship, semester-long projects run by the CPU Project Division. </p>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3 p-5">
        {projects.map((project) => (
        <ProjectCard key={project.id} title={project.title} description={project.description} tags={project.tags} githubUrl={project.githubUrl} banner={project.banner}/>
      ))}
      </div>
      <div className="p-5">
        <h2 className={`${zenDots.className} text-3xl tracking-tight`}>MEMBER PROJECTS // COMMUNITY BUILDS</h2>
        <p className="mt-4">(Member projects are coming soon. Built something? Submit it below!) </p>
      </div>
      <div>
        <SubmitCta/>
      </div>
    </div>
  );
}
