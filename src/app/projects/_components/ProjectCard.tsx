type ProjectCardProps = {
    title: string;
    description: string;
    githubUrl: string;
}

export default function ProjectCard({ title, description, githubUrl }: ProjectCardProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>
      <a href={githubUrl}>GitHub</a>
    </div>
  );
}