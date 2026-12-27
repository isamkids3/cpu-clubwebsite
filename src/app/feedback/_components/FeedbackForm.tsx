"use client";

import { startTransition, useActionState, useState, type FormEvent } from "react";
import { submitFeedback, type FeedbackState } from "./actions";
import RatingSelector from "./RatingSelector";

const INITIAL_STATE: FeedbackState = { status: "idle", message: "" };

const CARD =
  "mt-8 w-full max-w-md rounded-lg border border-neutral-300 bg-white p-6 text-neutral-900";
const INPUT =
  "mt-2 w-full rounded-lg border border-neutral-300 bg-white px-4 py-2 placeholder:text-neutral-400 focus:border-[#00a843] focus:outline-2 focus:outline-[#00ff66]";
const BUTTON =
  "w-full rounded-lg bg-[#2c2c2c] py-2.5 text-white transition-colors hover:bg-[#00ff66] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a843] disabled:cursor-wait disabled:opacity-60";

export default function FeedbackForm() {
  // Changing the key gives a fresh, empty form for "Send another".
  const [formKey, setFormKey] = useState(0);
  return <Form key={formKey} onReset={() => setFormKey((k) => k + 1)} />;
}

function Form({ onReset }: { onReset: () => void }) {
  const [state, formAction, isPending] = useActionState(submitFeedback, INITIAL_STATE);

  // Submitting this way keeps what the visitor typed if sending fails.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => formAction(formData));
  }

  if (state.status === "success") {
    return (
      <div className={`${CARD} text-center`} role="status">
        <p className="mb-2 text-2xl font-bold">Thank you!</p>
        <p className="mb-6">Your feedback has been sent.</p>
        <button type="button" onClick={onReset} className={BUTTON}>
          Send another
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} onSubmit={handleSubmit} className={`${CARD} space-y-6`}>
      <label className="block">
        Name <span className="text-neutral-500">(optional)</span>
        <input name="name" autoComplete="name" maxLength={100} placeholder="Your name" className={INPUT} />
      </label>

      <label className="block">
        Event / Project
        <input name="event" required maxLength={150} placeholder="Which event or project?" className={INPUT} />
      </label>

      <RatingSelector />

      <label className="block">
        Email <span className="text-neutral-500">(optional)</span>
        <input name="email" type="email" autoComplete="email" maxLength={200} placeholder="you@example.com" className={INPUT} />
      </label>

      <label className="block">
        Message
        <textarea name="message" required maxLength={2000} rows={4} placeholder="What went well? What could be better?" className={INPUT} />
      </label>

      {/* Spam trap, hidden from people */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {state.status === "error" && (
        <p role="alert" className="text-sm text-red-700">
          {state.message}
        </p>
      )}

      <button type="submit" disabled={isPending} className={BUTTON}>
        {isPending ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}
