import { SampleQuiz } from "./sample-quiz";

export function TryQuestion({
  showLaunchAction = false,
}: {
  showLaunchAction?: boolean;
}) {
  return (
    <section className="tint" id="try" aria-labelledby="try-title">
      <div className="wrap try-grid">
        <div className="try-side">
          <div className="sec-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">
              {showLaunchAction ? "Try a free question" : "Try one"}
            </p>
            <h2 id="try-title">
              {showLaunchAction
                ? "Meet Neo, your study buddy."
                : "Feel the click."}
            </h2>
            <p className="lede">
              {showLaunchAction
                ? "Pick an answer, then explore Neo Mode and Clinical Mode."
                : "Pick an answer, then check it."}
            </p>
          </div>
          <div className="try-mascot">
            <img src="/images/explanation-mascot.webp" alt="Neo holding a blue study tablet" />
          </div>
        </div>
        <SampleQuiz showLaunchAction={showLaunchAction} />
      </div>
    </section>
  );
}
