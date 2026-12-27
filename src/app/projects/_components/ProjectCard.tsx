import type { StaticImageData } from "next/image";
import Image from "next/image";
import GitHubIcon from "./GitHubIcon";

type ProjectCardProps = {
    title: string;
    description: string;
    githubUrl: string;
    tags: string[];
    banner: StaticImageData;
}

export default function ProjectCard({ title, description, githubUrl, tags, banner }: ProjectCardProps) {
  return (
    <div className="flex flex-col rounded-xl border border-neutral-800 bg-neutral-900 p-5">
        <div className="relative mb-4">
             <Image
        src={banner}
        alt={`${title} project`}
        className="mb-4 aspect-[2/1] w-full rounded-lg object-cover"
        />
        </div>
      <h2 className="text-lg font-bold text-white">{title}</h2>
      <p className="mb-4 mt-3 text-sm text-neutral-400">{description}</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
            <span key={tag} className="rounded border border-green-900 bg-green-950 px-2 py-1 text-xs text-green-300">
            {tag}
            </span>
        ))}
      </div>
      <a
      href={githubUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-auto self-start inline-flex items-center gap-2 rounded-md bg-green-400 px-4 py-2 text-sm font-bold text-black hover:bg-[#6BFF6B]"
      >
        <GitHubIcon/>
        GitHub</a>
    </div>
  );
}