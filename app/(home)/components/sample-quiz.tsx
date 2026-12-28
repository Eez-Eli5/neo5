"use client";

import { reviewLabel } from "../../review-copy";

import { ShareQuestion } from "./share-question";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from "react";

const answers = [
  ["A", "Right atrium"],
  ["B", "Right ventricle"],
  ["C", "Left atrium"],
  ["D", "Left ventricle"],
  ["E", "Aorta"],
] as const;
type Answer = (typeof answers)[number][0];
type Explanation = "eli" | "cli";
const correctAnswer: Answer = "D";

export function SampleQuiz({
  showLaunchAction = false,
}: {
  showLaunchAction?: boolean;
}) {
  const [choice, setChoice] = useState<Answer>();
  const [submitted, setSubmitted] = useState(false);
  const [tab, setTab] = useState<Explanation>("eli");
  const firstAnswer = useRef<HTMLInputElement>(null);
  const restoreFocus = useRef(false);
  const correct = !submitted || choice === correctAnswer;

  useEffect(() => {
    if (!submitted && restoreFocus.current) {
      firstAnswer.current?.focus();
      restoreFocus.current = false;
    }
  }, [submitted]);

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (choice) setSubmitted(true);
  }

  function resetQuiz() {
    restoreFocus.current = true;
    setChoice(undefined);
    setSubmitted(false);
    setTab("eli");
  }

  function optionClass(letter: Answer) {
    if (!submitted) return "opt";
    if (letter === correctAnswer) return "opt ok";
    return letter === choice ? "opt no" : "opt";
  }

  function navigateTabs(event: KeyboardEvent<HTMLDivElement>) {
    let next: Explanation;
    switch (event.key) {
      case "Home":
        next = "eli";
        break;
      case "End":
        next = "cli";
        break;
      case "ArrowLeft":
      case "ArrowRight":
        next = tab === "eli" ? "cli" : "eli";
        break;
      default:
        return;
    }

    event.preventDefault();
    setTab(next);
    event.currentTarget
      .querySelector<HTMLButtonElement>("#tab-" + next)
      ?.focus();
  }

  return (
    <form className="qcard" id="quiz" noValidate onSubmit={submitAnswer}>
      <div className="qmeta">
        <span className="chip">Exam-style question</span>
        <span className="chip">Physiology</span>
      </div>
      <h3 id="q-text">
        Which chamber of the heart pumps oxygen-rich blood to the rest of the
        body?
      </h3>
      <fieldset
        className={submitted ? "opts done" : "opts"}
        id="opts"
        aria-labelledby="q-text"
      >
        {answers.map(([letter, answer]) => (
          <label className={optionClass(letter)} data-k={letter} key={letter}>
            <input
              type="radio"
              name="ans"
              id={"ans-" + letter.toLowerCase()}
              value={letter}
              checked={choice === letter}
              disabled={submitted}
              onChange={() => setChoice(letter)}
              ref={letter === "A" ? firstAnswer : undefined}
            />
            <span className="k">{letter}</span>
            {answer}
          </label>
        ))}
      </fieldset>
      <button
        className="btn btn-primary checkbtn"
        id="check"
        type="submit"
        disabled={!choice}
        hidden={submitted}
      >
        Check answer
      </button>
      <div id="after" hidden={!submitted}>
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div className="result" role="status" aria-live="polite">
            <img
              id="res-img"
              src={
                correct
                  ? "/images/neo-cheering.webp"
                  : "/images/neo-thinking.webp"
              }
              alt=""
            />
            <div>
              <b id="res-title">{correct ? "Correct." : "Not quite."}</b>
              <p id="res-text">
                {correct
                  ? "The left ventricle is the strongest chamber."
                  : "The answer is D, the left ventricle."}
              </p>
            </div>
          </div>
          <div
            className="tabs"
            role="tablist"
            aria-label="Explanation"
            onKeyDown={navigateTabs}
          >
            <button
              type="button"
              role="tab"
              id="tab-eli"
              aria-selected={tab === "eli"}
              tabIndex={tab === "eli" ? 0 : -1}
              onClick={() => setTab("eli")}
              aria-controls="pan-eli"
            >
              Neo Mode
            </button>
            <button
              type="button"
              role="tab"
              id="tab-cli"
              aria-selected={tab === "cli"}
              tabIndex={tab === "cli" ? 0 : -1}
              onClick={() => setTab("cli")}
              aria-controls="pan-cli"
            >
              Clinical Mode
            </button>
          </div>
          <div
            className="panel p-eli"
            role="tabpanel"
            id="pan-eli"
            aria-labelledby="tab-eli"
            hidden={tab !== "eli"}
            tabIndex={0}
          >
            <h4>Think of it like this</h4>
            <p>
              Your heart is a water station with two pumps. The right pump sends
              used water to the cleaning plant, your lungs. The left pump sends
              clean water to the whole town, so it has to be the strongest pump.
            </p>
          </div>
          <div
            className="panel p-cli"
            role="tabpanel"
            id="pan-cli"
            aria-labelledby="tab-cli"
            hidden={tab !== "cli"}
            tabIndex={0}
          >
            <h4>Clinical Mode</h4>
            <p>
              Oxygenated blood returns from the lungs through the pulmonary
              veins to the left atrium. It passes through the mitral valve into
              the left ventricle, which contracts to eject it through the aortic
              valve into the aorta and the systemic circulation. Its wall is
              much thicker than the right ventricle's because it pumps against
              the higher systemic pressure.
            </p>
          </div>
          <details className="why">
            <summary>Why not the others?</summary>
            <ul>
              <li>
                <b>A. Right atrium:</b> receives deoxygenated blood from the
                body through the venae cavae.
              </li>
              <li>
                <b>B. Right ventricle:</b> pumps deoxygenated blood to the lungs
                through the pulmonary trunk.
              </li>
              <li>
                <b>C. Left atrium:</b> receives oxygen-rich blood from the
                lungs, then passes it to the left ventricle.
              </li>
              <li>
                <b>E. Aorta:</b> carries the blood to the body, but it is an
                artery, not a chamber.
              </li>
            </ul>
          </details>
          {showLaunchAction && (
            <div className="quiz-launch">
              <h4>Want more questions like this?</h4>
              <a className="btn btn-primary" href="#launch-updates">
                Notify me when neo5 is available
              </a>
              <ShareQuestion />
            </div>
          )}
          <button
            type="button"
            className="btn btn-ghost"
            id="reset"
            onClick={resetQuiz}
          >
            Try again
          </button>
        </div>
      </div>
      <p className="qfoot">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
        {showLaunchAction ? reviewLabel : "Reviewed by a doctor"}
      </p>
    </form>
  );
}
