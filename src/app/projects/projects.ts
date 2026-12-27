export type Project = {
    id: string;
    title: string;
    description: string;
    githubUrl: string;
};

export const projects: Project[] = [
   {id: "CPUPortal", title:"CPU Portal", description:"The official club website and member dashboard.", githubUrl:"https://github.com"},
   {id: "HackHW", title:"HackHW Platform", description:"End-to-end hackathon platform handling team registration, project submissions and live judging for 200+ participants.", githubUrl:"https://github.com"},
   {id: "CampNav", title:"Campus Navigator", description:"AR wayfinding app guiding students to find lecture halls and other facilities with ease.", githubUrl:"https://github.com"} 
]