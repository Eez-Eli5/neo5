import { reviewDescription } from "../../review-copy";
const paths = ["M3 9l9-5 9 5-9 5-9-5zm4 3v6c3 2 7 2 10 0v-6", "M3 20v-3a4 4 0 0 1 4-4h3m8 7v-3a4 4 0 0 0-4-4h-3M8 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M12 3l7 3v6c0 4.5-3 7-7 9-4-2-7-4.5-7-9V6l7-3zm-3 9 2 2 4-4", "M4 12l5 5L20 6", "M4 4h16v16H4zm4 4h8m-8 4h8m-8 4h5", "M3 5c4-2 7-1 9 1 2-2 5-3 9-1v14c-4-2-7-1-9 1-2-2-5-3-9-1V5zM12 6v14", "M12 5c-4-4-9 0-7 5-4 3-1 8 3 8 0 3 4 3 4 0V5zm0 0c4-4 9 0 7 5 4 3 1 8-3 8 0 3-4 3-4 0", "M7 3v8c0 4 10 4 10 0V3M7 3H4m13 0h3m-8 12v4a2 2 0 0 0 4 0v-1", "M3 6h18M5 6v5c0 4 3 7 7 7s7-3 7-7V6M12 18v3m-4 0h8M3 6V3h18v3", "M2 9l10-6 10 6-10 6L2 9zm5 3v6a11 11 0 0 0 10 0v-6"];
function Icon({index}: {index:number}) {return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[index]}/></svg>}
export function Credibility(){const items=["Built for medical students","Written by medical educators","Academically reviewed","Curriculum-informed","Exam-style questions","Neo Mode & Clinical Mode"];return <section className="facts credibility-ticker" aria-label="Academic commitments"><input className="ticker-pause" type="checkbox" id="pause-credentials"/><label className="ticker-pause-label" htmlFor="pause-credentials">Pause motion</label><div className="ticker"><div className="track">{[0,1].map(copy=><ul key={copy} aria-hidden={copy===1?true:undefined}>{items.map((item,index)=><li key={item}><Icon index={index}/><span>{item}</span></li>)}</ul>)}</div></div></section>}
export function Ecosystem() {
  return (
    <section id="products" className="ecosystem" aria-labelledby="product-heading">
      <div className="wrap">
        <div className="product-platform">
          <div className="platform-heading">
            <h2 id="product-heading">One platform. Beyond the question bank.</h2>
            <p>We are building for every stage of the medical learning journey.</p>
          </div>
          <div className="platform-grid">
            <article className="platform-card platform-first">
              <div className="platform-icon" aria-hidden="true">
                <svg viewBox="0 0 128 112" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M64 28C48 13 24 11 8 20v69c18-10 39-7 56 7 17-14 38-17 56-7V20c-16-9-40-7-56 8Zm0 0v67"/>
                  <path d="m79 52 10 10 17-18"/>
                </svg>
              </div>
              <div className="platform-content">
                <h3>Question Bank</h3>
                <span className="first-release">First release</span>
                <p>Exam-style questions with simple, clinical and why-not explanations.</p>
                <a className="btn btn-primary" href="#try">Explore the Question Bank</a>
              </div>
            </article>
            <article className="platform-card platform-next">
              <div className="platform-icon" aria-hidden="true">
                <svg viewBox="0 0 132 112" fill="currentColor">
                  <path d="M4 104C23 56 44 26 65 45c16 18 21 25 61-30-28 68-43 81-62 60-20-24-34-4-60 29Z"/>
                </svg>
              </div>
              <div className="platform-content">
                <h3>Your learning journey continues.</h3>
                <p>We are building more ways to help you understand medicine.</p>
                <a className="btn btn-ghost" href="#launch-updates">Get launch updates</a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
export function Reviews() {
  return <section id="reviews" className="reviews-section" aria-labelledby="student-reviews-title">
    <div className="wrap">
      <div className="section-line compact-review-heading">
        <h2 id="student-reviews-title">What our students are saying</h2>
        <div className="review-actions">
          <a className="btn btn-ghost" href="/reviews">Read reviews</a>
          <a className="btn btn-primary" href="/reviews#leave-review">Leave a review</a>
        </div>
      </div>
    </div>
  </section>;
}
export function LaunchFAQ() {
  const faqs=[
    {q:"What does neo5 mean?",a:<p>neo5 stands for Neocortex, explained like you&rsquo;re 5. Neo explains simply first, then gives you the full clinical explanation.</p>},
    {q:"Can I try neo5 before downloading?",a:<p>Yes. <a href="#try">Try a free question</a> and explore Neo Mode, Clinical Mode and the Why Not explanation.</p>},
    {q:"Which exams does neo5 cover?",a:<p>We are starting with medical exam-style practice. More learning experiences will follow as neo5 grows.</p>},
    {q:"When can I get the app?",a:<p>neo5 is coming soon to the App Store and Google Play. <a href="#launch-updates">Get launch updates</a> to stay informed.</p>},
    {q:"Is neo5 free?",a:<p>Yes, there is a free plan. A paid plan unlocks everything. Prices are shown in the app before you buy.</p>},
    {q:"Who checks the questions?",a:<p>{reviewDescription} If you spot a mistake, tap &ldquo;Report an error&rdquo; in the app and we fix it.</p>},
    {q:"Can I use my account on more than one phone?",a:<p>The free plan works on one device. Some paid plans allow a second device. Accounts are personal and can&rsquo;t be shared.</p>},
    {q:"How do I cancel a subscription or delete my account?",a:<p>Cancel in your App Store or Google Play subscription settings; deleting the app does not cancel it. Delete your account in the app or by email. You have 30 days to change your mind.</p>},
    {q:"Can my university or tutorial centre partner with neo5?",a:<p>Yes. We welcome conversations with medical schools and tutors. <a href="#schools">Partner with us.</a></p>},
    {q:"Is neo5 a substitute for clinical judgment?",a:<p>No. neo5 is designed for medical education and study. Patient care requires the judgment of a qualified healthcare professional.</p>}
  ];
  return <section id="faq" className="launch-faq" aria-labelledby="faq-title"><div className="wrap">
    <div className="faq-heading"><h2 id="faq-title">Frequently asked questions</h2><a href="/contact">Still have a question? Contact us</a></div>
    <div className="launch-faq-grid">{faqs.map(f=><details key={f.q}><summary>{f.q}</summary>{f.a}</details>)}</div>
  </div></section>;
}
