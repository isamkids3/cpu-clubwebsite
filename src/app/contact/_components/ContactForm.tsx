"use client";
 
import { useState, type FormEvent } from "react";
 
const INPUT =
  "mt-2 block w-full rounded-lg bg-[#cdcdcd] px-4 py-2.5 text-neutral-900 placeholder:text-neutral-500 focus:outline-2 focus:outline-offset-2 focus:outline-[#01ff66]";
 
const FIELDS = [
  { name: "name", label: "Name", type: "text", autoComplete: "given-name" },
  { name: "surname", label: "Surname", type: "text", autoComplete: "family-name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
];
 
export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
 
  // Frontend only, nothing sent yet. Connect backend here
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }
 
  return (
    <form
      onSubmit={handleSubmit}
      onChange={() => setSubmitted(false)}
      className="w-full max-w-xs space-y-6 rounded-lg border border-neutral-500 bg-[#1b1b1f] p-6 text-white"
    >
      {FIELDS.map(({ label, ...field }) => (
        <label key={field.name} className="block">
          {label}
          <input {...field} required placeholder="Value" className={INPUT} />
        </label>
      ))}
 
      <label className="block">
        Message
        <textarea name="message" required rows={3} placeholder="Value" className={`${INPUT} resize-y`} />
      </label>
 
      <div>
        <button
          type="submit"
          className="w-full cursor-pointer rounded-lg bg-[#14ae5c] py-2.5 text-white transition-colors hover:bg-[#01ff66] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01ff66]"
        >
          Submit
        </button>
 
        <p role="status" className="mt-3 text-center text-sm text-neutral-300 empty:mt-0">
          {submitted ? "Message sending isn't available yet." : ""}
        </p>
      </div>
    </form>
  );
}