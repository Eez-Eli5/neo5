import { reviewLabel } from "../../review-copy";
import { PhonePreviews } from "./phone-previews";

export function InsideTheApp({
  expandedReview = false,
}: {
  expandedReview?: boolean;
}) {
  return (
    <section id="inside" aria-labelledby="inside-title">
      <div className="wrap">
        <div className="sec-head">
          <p className="eyebrow">Inside the app</p>
          <h2 id="inside-title">One question. Three layers of understanding.</h2>
        </div>
        <PhonePreviews>
          <figure className="phone">
            <div className="frame">
              <div className="screen" aria-hidden="true">
                <div className="s-meta">
                  <span>Physiology</span>
                  <span>12 / 40</span>
                </div>
                <div className="s-bar">
                  <i></i>
                </div>
                <span className="s-chip">Exam-style question</span>
                <p className="s-q">
                  Which chamber pumps oxygen-rich blood to the rest of the body?
                </p>
                <div className="s-opt">
                  <i>A</i>Right atrium
                </div>
                <div className="s-opt no">
                  <i>B</i>Right ventricle
                </div>
                <div className="s-opt">
                  <i>C</i>Left atrium
                </div>
                <div className="s-opt ok">
                  <i>D</i>Left ventricle
                </div>
                <div className="s-opt">
                  <i>E</i>Aorta
                </div>
                <div className="s-card s-blue">
                  <b>Why not B?</b>The right ventricle sends blood to the lungs,
                  not the body.
                </div>
                <div className="s-foot">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.6"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  {expandedReview ? reviewLabel : "Reviewed by a doctor"}
                </div>
              </div>
            </div>
            <figcaption>Answer and see why</figcaption>
          </figure>
          <figure className="phone">
            <div className="frame">
              <div className="screen" aria-hidden="true">
                <div className="s-meta">
                  <span>Heart</span>
                  <span>Explained</span>
                </div>
                <div className="s-tabs">
                  <span className="on">Neo Mode</span>
                  <span>Clinical Mode</span>
                </div>
                <div className="s-card s-amber">
                  <b>Think of it like this</b>Your heart is a water station with
                  two pumps. The right pump sends used water to the cleaning
                  plant, your lungs. The left pump sends clean water to the
                  whole town, so it has to be the strongest.
                </div>
                <div className="s-card s-blue">
                  <b>Clinical Mode</b>Oxygenated blood enters the left atrium from
                  the pulmonary veins, passes the mitral valve, and the left
                  ventricle ejects it through the aortic valve into the systemic
                  circulation.
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "4px",
                  }}
                >
                  <img
                    src="/images/explanation-mascot.webp"
                    alt=""
                    style={{ width: "118px" }}
                  />
                </div>
                <div className="s-btn">Next question</div>
              </div>
            </div>
            <figcaption>Simple first, then clinical</figcaption>
          </figure>
          <figure className="phone">
            <div className="frame">
              <div className="screen" aria-hidden="true">
                <div className="s-meta">
                  <span>Review · Anatomy</span>
                  <span>14 / 25</span>
                </div>
                <div className="s-bar">
                  <i style={{ width: "56%" }}></i>
                </div>
                <div className="flash">
                  <span className="s-chip">Thorax</span>
                  <p className="s-q">
                    Which main bronchus is wider, shorter and more vertical?
                  </p>
                  <span className="reveal">Tap to reveal</span>
                  <img src="/images/neo-thinking.webp" alt="" />
                </div>
                <div className="grade">
                  <span className="g1">
                    Again<small>10 min</small>
                  </span>
                  <span className="g2">
                    Hard<small>12 h</small>
                  </span>
                  <span className="g3">
                    Good<small>2 days</small>
                  </span>
                  <span className="g4">
                    Easy<small>5 days</small>
                  </span>
                </div>
              </div>
            </div>
            <figcaption>Review what you missed</figcaption>
          </figure>
        </PhonePreviews>
      </div>
    </section>
  );
}
