import { reviewDescription, reviewLabel } from "../../review-copy";

export function Quality({
  expandedReview = false,
}: {
  expandedReview?: boolean;
}) {
  return (
    <section id="quality" className="quality-section" aria-labelledby="q-title">
      <div className="wrap qsplit">
        <div className="qround">
          <img
            loading="lazy"
            src="/images/academic-scholar-v2.png"
            alt="Illustrative image of a medical professor reviewing teaching materials in his office"
          />
          <span className="ring" aria-hidden="true"></span>
        </div>
        <div>
          <div className="sec-head">
            
            <h2 id="q-title">Academic quality comes first.</h2>
            <p className="lede">
              Reliable medical learning, built on academic expertise and careful review.
            </p>
          </div>
          <ul className="bigicons">
            <li>
              <span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </span>
              Academically reviewed
            </li>
            <li>
              <span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </span>
              Written by medical educators
            </li>
            <li>
              <span>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 21V4c4.5-2 9.5 2 14 0v10c-4.5 2-9.5-2-14 0" />
                </svg>
              </span>
              Quality checked
            </li>
          </ul>
          <details className="academic-standards">
            <summary>Our academic standards</summary>
            <div className="academic-standards-content">
              <p>Our academic workflow is designed around relevant medical curricula, established academic references and independent subject-expert review.</p>
              <ol>
                <li><strong>Written by medical educators:</strong> medical educators develop exam-style questions and clear explanations.</li>
                <li><strong>Reviewed by subject experts:</strong> doctors and subject specialists assess medical accuracy, question clarity and the reasoning behind every answer option.</li>
                <li><strong>Quality control:</strong> reviewers document necessary corrections with academic references; content goes through quality checks before release.</li>
              </ol>
              <p>Spot a potential error or have a question? <a href="mailto:admin@sviconinc.com?subject=neo5%20academic%20feedback">Contact our academic team.</a></p>
              <small>Curriculum-informed; no regulatory endorsement is claimed.</small>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
