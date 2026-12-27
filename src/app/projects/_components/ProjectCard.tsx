type ProjectCardProps = {
    title: string;
    description: string;
    githubUrl: string;
}

export default function ProjectCard({ title, description, githubUrl }: ProjectCardProps) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-neutral-900 p-5">
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <p className="mt-3 text-sm text-neutral-400">{description}</p>
      <a 
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-block rounded-md bg-green-400 px-4 py-2 text-sm font-bold text-black hover:bg-[#6BFF6B]]"
      >GitHub</a>
    </div>
  );
}