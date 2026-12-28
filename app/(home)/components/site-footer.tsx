import { SocialLink } from "./launch-links";

export function SiteFooter() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div>
            <a className="fbrand" href="/" aria-label="neo5 home">
              <img src="/images/neo5-approved-wordmark.svg" alt="neo5" className="neo5-wordmark" />
            </a>
            <p className="fnote">
              Your way of learning. For medical education.
            </p>
            <div className="socials">
              <SocialLink platform="instagram" label="neo5 on Instagram">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="1"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </SocialLink>
              <SocialLink platform="tiktok" label="neo5 on TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6z" />
                </svg>
              </SocialLink>
              <SocialLink platform="linkedin" label="neo5 on LinkedIn">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z" />
                </svg>
              </SocialLink>
              <SocialLink platform="x" label="neo5 on X">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z" />
                </svg>
              </SocialLink>
            </div>
          </div>
          <div>
            <h4>Product</h4>
            <ul>
              <li>
                <a href="/#products">Products</a>
              </li>
              <li>
                <a href="/#inside">Inside the app</a>
              </li>
              <li>
                <a href="/#try">Try a question</a>
              </li>
              <li>
                <a href="/#faq">FAQ</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <a href="/#schools">Partner with Us</a>
              </li>
              <li>
                <a href="/careers">Careers</a>
              </li>
              <li>
                <a href="/about">About Us</a>
              </li>
              <li><a href="/#reviews">Reviews</a>
              </li>
              <li><a href="/contact">Contact us</a>
              </li>
            </ul>
          </div>
          <div>
            <h4>Legal</h4>
            <ul>
              <li>
                <a href="/privacy">Privacy policy</a>
              </li>
              <li>
                <a href="/terms">Terms and conditions</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="fbottom">
          <span>© 2026 SViCon Inc. All rights reserved.</span>
          <span>neo5 is a product of SViCon Inc.</span>
        </div>
      </div>
    </footer>
  );
}
