"use client";

import { useState } from "react";

export function ShareQuestion() {
  const [feedback, setFeedback] = useState("");
  const [manualLink, setManualLink] = useState("");

  async function copyQuestion() {
    const question = new URL(window.location.pathname, window.location.origin);
    question.hash = "try";
    try {
      await navigator.clipboard.writeText(question.href);
      setManualLink("");
      setFeedback("Question link copied.");
    } catch {
      setManualLink(question.href);
      setFeedback("Copy the question link below.");
    }
  }

  return (
    <div className="quiz-share">
      <button className="btn btn-ghost" type="button" onClick={copyQuestion}>
        Share this question with a study partner
      </button>
      {feedback && <p role="status">{feedback}</p>}
      {manualLink && (
        <input
          aria-label="Question link"
          readOnly
          value={manualLink}
          onFocus={(event) => event.target.select()}
        />
      )}
    </div>
  );
}
