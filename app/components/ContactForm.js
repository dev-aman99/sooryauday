"use client";

import { useState, useSyncExternalStore } from "react";

const fieldClassName =
  "mt-1 w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition-colors placeholder:text-slate-400 focus:border-sky-500";

let currentChallenge = null;
const challengeSubscribers = new Set();

function getChallengeSnapshot() {
  return currentChallenge;
}

function getServerChallengeSnapshot() {
  return null;
}

function subscribeToChallenge(onChange) {
  challengeSubscribers.add(onChange);

  if (!currentChallenge) {
    const values = new Uint32Array(2);
    window.crypto.getRandomValues(values);
    const first = (values[0] % 9) + 1;
    const second = (values[1] % 9) + 1;
    currentChallenge = { first, second, answer: first + second };

    challengeSubscribers.forEach((subscriber) => subscriber());
  }

  return () => {
    challengeSubscribers.delete(onChange);
    if (challengeSubscribers.size === 0) currentChallenge = null;
  };
}

export default function ContactForm() {
  const [formMessage, setFormMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const challenge = useSyncExternalStore(
    subscribeToChallenge,
    getChallengeSnapshot,
    getServerChallengeSnapshot,
  );

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    if (
      !challenge ||
      Number(formData.get("security")) !== challenge.answer
    ) {
      setFormMessage("Wrong answer. Please try again.");
      return;
    }

    setIsSubmitting(true);
    setFormMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          message: formData.get("message"),
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        setFormMessage(result.error || "Unable to send your message.");
        return;
      }

      form.reset();
      setFormMessage("Your message has been sent successfully.");
    } catch {
      setFormMessage("Unable to send your message. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block text-xs font-semibold text-slate-700">
          Name *
          <input
            className={fieldClassName}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Enter your name"
            required
          />
        </label>
        <label className="block text-xs font-semibold text-slate-700">
          Email *
          <input
            className={fieldClassName}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            required
          />
        </label>
      </div>
      <label className="block text-xs font-semibold text-slate-700">
        Phone *
        <input
          className={fieldClassName}
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="Enter your phone number"
          required
        />
      </label>
      <label className="block text-xs font-semibold text-slate-700">
        Message *
        <textarea
          className={`${fieldClassName} min-h-24 resize-y`}
          name="message"
          placeholder="Write your message here..."
          required
        />
      </label>
      <div className="flex flex-wrap items-end gap-3">
        <label className="block text-xs font-semibold text-slate-700">
          Security check *{" "}
          <span className="ml-1 font-normal">
            {challenge
              ? `${challenge.first} + ${challenge.second} =`
              : "Loading question..."}
          </span>
          <input
            className={`${fieldClassName} w-28`}
            name="security"
            type="number"
            inputMode="numeric"
            aria-label={
              challenge
                ? `Answer to ${challenge.first} plus ${challenge.second}`
                : "Security check answer"
            }
            disabled={!challenge}
            required
          />
        </label>
        <button
          type="submit"
          disabled={isSubmitting || !challenge}
          className="inline-flex h-10 items-center justify-center bg-[#07345c] px-5 text-xs font-bold text-white transition-colors hover:bg-[#0a477b]"
        >
          {isSubmitting ? "Sending..." : "Send message"}
        </button>
      </div>
      <p aria-live="polite" className="min-h-5 text-xs text-slate-600">
        {formMessage}
      </p>
    </form>
  );
}
