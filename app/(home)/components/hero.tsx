import { reviewLabel } from "../../review-copy";
import { AppBadges } from "./app-badges";

export function Hero({ quizPreview = false }: { quizPreview?: boolean }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div
        className="hero-photo"
        role="img"
        aria-label="A surgical team from different backgrounds working together in an operating theatre"
      ></div>
      <div className="wrap">
        <h1 id="hero-title">
          {quizPreview
            ? "Easy to understand. Harder to forget."
            : "Easy to learn. Hard to forget."}
        </h1>
        <p className="lede">
          {quizPreview
            ? "Neo explains simply, like you’re five."
            : "Learn medicine the easy way. Exam-style questions, explained simply first, then clinically."}
        </p>
        {quizPreview && (
          <div className="hero-quiz-action">
            <a className="btn btn-primary" href="#try">
              Try a free question
            </a>
            <a className="hero-download-link" href="#reviews">
              What our students say
            </a>
          </div>
        )}
        {!quizPreview && <AppBadges />}
      </div>
    </section>
  );
}
