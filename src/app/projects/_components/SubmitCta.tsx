import { zenDots } from "../fonts";
import ExternalLinkIcon from "./ExternalLinkIcon";
export const SUBMIT_FORM_URL = "https://forms.google.com";

export default function Hero() {
  return (
    <div className="flex flex-col gap-6 rounded-xl border border-neutral-800 bg-neutral-900 p-5 md:flex-row md:items-center md:justify-between">
        <div className="max-w-xl">
            <h2 className={`${zenDots.className} text-3xl tracking-tight`}>Built something worth showing off?</h2>
        <p className="mb-4 mt-3 text-sm text-neutral-400">
        Whether it&apos;s a hackathon prototype, a coursework extension or a weekend experiment... submit it to the showcase! 
        Club projects are reviewed by the Project Division; member projects go live after a quick check.
        </p>
        </div>
    
        <div className="flex shrink-0 flex-wrap gap-3">
            <a 
            href = {SUBMIT_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-green-400 px-4 py-2 text-sm font-bold text-black hover:bg-[#6BFF6B]">
            <ExternalLinkIcon/>
            SUBMIT PROJECT
            </a>
            <a
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-md border border-neutral-700 bg-neutral-800 px-4 py-2 text-sm font-bold text-white hover:bg-white-200">    
            SUBMISSION GUIDE
            </a>
        </div>
    </div>
  )}