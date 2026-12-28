import type { Metadata } from "next";
import { SiteHeader } from "../components/site-header";
import { SiteFooter } from "../components/site-footer";
import { SiteFont } from "../../site-font";
import "../home.css";

export const metadata: Metadata = { title: "Contact us | neo5" };

const EMAIL = "admin@sviconinc.com";

const topics = [
  {
    title: "Students",
    text: "Questions about the app, your account or launch dates.",
    subject: "neo5 student enquiry",
  },
  {
    title: "Schools and tutors",
    text: "Partner with us to support your students.",
    subject: "Partnering with neo5",
  },
  {
    title: "Medical educators",
    text: "Write, review or teach with us.",
    subject: "neo5 educator enquiry",
  },
  {
    title: "Press and partnerships",
    text: "Media, sponsorship and business enquiries.",
    subject: "neo5 press and partnerships",
  },
];

export default function Page() {
  return (
    <>
      <SiteFont weights="400;500;600;700" />
      <SiteHeader />
      <main className="wrap company-page contact-page">
        <p className="eyebrow">We&rsquo;d love to hear from you</p>
        <h1>Contact us</h1>
        <p className="lede">
          Write to us at <strong className="contact-email">{EMAIL}</strong>. We usually reply
          within two working days.
        </p>
        <div className="contact-grid">
          {topics.map((t) => (
            <a
              key={t.title}
              className="contact-card"
              href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}`}
            >
              <strong>{t.title}</strong>
              <span>{t.text}</span>
              <em>Email us &rarr;</em>
            </a>
          ))}
        </div>
        <p className="contact-note">
          neo5 is a product of SViCon Inc.
        </p>
      </main>
      <SiteFooter />
    </>
  );
}
