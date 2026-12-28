export function SchoolsAndCareers({
  refinedPhoto = false,
}: {
  refinedPhoto?: boolean;
}) {
  return (
    <section aria-label="Schools and careers">
      <div className="wrap duo2">
        <article className="pcard" id="schools">
          <div className="pimg">
            <img
              loading="lazy"
              src="/images/partner-medical-classroom.png"
              alt="Illustrative image of a medical lecturer teaching a multicultural classroom"
            />
          </div>
          <div className="pbody">
            <p className="eyebrow">For medical schools and tutors</p>
            <h2>Partner with neo5.</h2>
            <p>
              Help your students prepare with confidence, from first exams to
              licensing.
            </p>
            <a
              className="btn btn-primary"
              href="mailto:admin@sviconinc.com?subject=Partnering%20with%20neo5"
            >
              Partner with Us
            </a>
          </div>
        </article>
        <article className="pcard" id="team">
          <div className="pimg">
            <img
              loading="lazy"
              src={
                refinedPhoto
                  ? "/images/medical-team-full.webp"
                  : "/images/medical-team.jpg"
              }
              srcSet={
                refinedPhoto
                  ? "/images/medical-team-standard.webp 840w, /images/medical-team-full.webp 1672w"
                  : undefined
              }
              sizes={
                refinedPhoto
                  ? "(max-width: 860px) calc(100vw - 40px), (max-width: 1180px) calc((100vw - 60px) / 2), 560px"
                  : undefined
              }
              alt="A doctor and an engineer working together on the neo5 app"
            />
          </div>
          <div className="pbody">
            <p className="eyebrow">Join our team</p>
            <h2>Help shape the future of medicine.</h2>
            <p>
              Doctors and tech talent, build the future of medical learning with
              us.
            </p>
            <a
              className="btn btn-ghost"
              href="/careers"
            >
              Explore careers
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
