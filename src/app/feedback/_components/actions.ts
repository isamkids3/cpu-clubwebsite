"use server";

export type FeedbackState = {
  status: "idle" | "success" | "error";
  message: string;
};

// Runs on the server, so the Google Sheet link is never sent to visitors.
export async function submitFeedback(
  _previous: FeedbackState,
  formData: FormData,
): Promise<FeedbackState> {
  const read = (key: string) => String(formData.get(key) ?? "").trim();

  // Spam trap: real visitors never see this field, bots often fill it in.
  if (read("website")) return { status: "success", message: "" };

  const feedback = {
    name: read("name"),
    event: read("event"),
    rating: Number(read("rating")),
    email: read("email"),
    message: read("message"),
  };

  if (!feedback.event || !feedback.message) {
    return fail("Please fill in the event or project and your message.");
  }
  if (!Number.isInteger(feedback.rating) || feedback.rating < 1 || feedback.rating > 5) {
    return fail("Please choose a rating from 1 to 5.");
  }
  if (feedback.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(feedback.email)) {
    return fail("That email address doesn't look right.");
  }
  if (
    feedback.name.length > 100 ||
    feedback.event.length > 150 ||
    feedback.email.length > 200 ||
    feedback.message.length > 2000
  ) {
    return fail("One of your answers is too long.");
  }

  const url = process.env.FEEDBACK_WEBHOOK_URL;
  if (!url) {
    console.error("FEEDBACK_WEBHOOK_URL is not set, so feedback cannot be saved.");
    return fail("The feedback form isn't connected yet. Please try again later.");
  }

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(feedback),
      signal: AbortSignal.timeout(10000),
    });
    const result = await response.json();
    if (!response.ok || !result.ok) throw new Error("Feedback was not saved");
  } catch (error) {
    console.error(error);
    return fail("We couldn't send your feedback. Please try again.");
  }

  return { status: "success", message: "" };
}

function fail(message: string): FeedbackState {
  return { status: "error", message };
}
