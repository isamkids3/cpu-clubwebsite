import type { StaticImageData } from "next/image";
import CPUPortal from "./_images/CPUPortal.png";
import HackHW from "./_images/HackHW.png";
import CampNav from "./_images/CampusNavigator.png";

export type Project = {
    id: string;
    title: string;
    description: string;
    githubUrl: string;
    tags: string[];
    banner: StaticImageData;
};

export const projects: Project[] = [
   {id: "CPUPortal", title:"CPU Portal", description:"The official club website and member dashboard.", tags:["Next.js", "TypeScript", "Tailwind", "Supabase"], githubUrl:"https://github.com", banner: CPUPortal},
   {id: "HackHW", title:"HackHW Platform", description:"End-to-end hackathon platform handling team registration, project submissions and live judging for 200+ participants.", tags:["React", "PostgreSQL", "Docker", "Node.js"], githubUrl:"https://github.com", banner: HackHW},
   {id: "CampNav", title:"Campus Navigator", description:"AR wayfinding app guiding students to find lecture halls and other facilities with ease.", tags:["Flutter", "ARCore", "Firebase"], githubUrl:"https://github.com", banner:CampNav} 
]