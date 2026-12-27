const SUBMIT_FORM_URL = "https://forms.google.com";
const GITHUB_URL = "https://github.com";
const LIGHT_GREY = "#2B2E31"; 
const DARKER_GREY = "#121314";

export default function Hero() {
  return (
    <div className="p-5">
    <h1 className="text-5xl font-bold tracking-tight">
        Shipped by students. Built for real users. 
    </h1>
    <p className="mb-4 mt-3 text-sm text-neutral-400">
        From official club builds run by our Project Division to side projects our members ship on their own. 
        This is where CPU code meets the real world. 
        Explore the stack behind each project, try the live demos, and dig into the source on GitHub.
    </p>
        <div className="mt-6 flex flex-wrap gap-4">
        <a 
        href = {SUBMIT_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block rounded-md bg-green-400 px-4 py-2 text-sm font-bold text-black hover:bg-[#6BFF6B]">
            SUBMIT A PROJECT
        </a>
        <a
            href = {GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block rounded-md border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-bold text-white hover:bg-[LIGHT_GREY]"
            >
            CPU ON GITHUB
        </a>
        </div>
    </div>
  )}