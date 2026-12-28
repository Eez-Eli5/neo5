import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { SiteFont } from "../../site-font";
import "../home.css";

export const metadata: Metadata = { title: "About us | neo5" };

const Neo5 = () => (
  <span className="brand-inline">
    neo<span className="brand-digit">5</span>
  </span>
);

export default function Page() {
  return (
    <>
      <SiteFont weights="400;500;600;700" />
      <SiteHeader />
      <main className="wrap company-page">
        <p className="eyebrow">Your way of learning</p>
        <h1>
          About <Neo5 />
        </h1>
        <p className="lede">Medicine, understood deeply, by anyone, anywhere.</p>

        <h2>
          What <Neo5 /> means
        </h2>
        <p>
          <Neo5 /> stands for <strong>Neocortex, explained like you&rsquo;re 5</strong>. The
          neocortex is the part of the brain we use to think, reason and learn. &ldquo;Like
          you&rsquo;re 5&rdquo; is our promise: we explain hard medicine so simply that it makes
          sense the first time, then build up to the full clinical picture.
        </p>

        <h2>How we started</h2>
        <p>
          <Neo5 /> began with a medical student&rsquo;s frustration. Wanting real clinical
          experience, she kept running into closed doors. Medicine is complex, and students are
          often kept at a distance from the very things they need to learn. At the same time,
          too much of medicine was taught as facts to memorise rather than ideas to understand.
        </p>
        <p>
          So she asked a simple question: what if medicine could be connected to everyday life,
          so that understanding comes first and memory follows? That question became <Neo5 />.
        </p>

        <h2>Our mission</h2>
        <p>
          To level the ground in medical learning. A student&rsquo;s chance to understand
          medicine deeply should not depend on where they study or what they can afford.
          Wherever a student is in the world, they deserve the same clear, high-quality way to
          learn.
        </p>

        <h2>Our approach</h2>
        <p>
          We bring medical education and technology together, with academic quality and human
          review first. We start with exam-style practice and clear explanations, and we are
          building towards study, clinical learning and community tools.
        </p>
        <a className="btn btn-primary" href="/#products">
          Explore our product vision
        </a>
      </main>
      <SiteFooter />
    </>
  );
}
