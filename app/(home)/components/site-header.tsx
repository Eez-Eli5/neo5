"use client";

import { useState, type KeyboardEvent, type MouseEvent } from "react";
import { toggleTheme } from "../../theme";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeAfterNavigation(event: MouseEvent<HTMLDivElement>) {
    if (event.target instanceof Element && event.target.closest("a"))
      setMenuOpen(false);
  }

  function closeWithEscape(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "Escape") return;
    setMenuOpen(false);
    document.getElementById("burger")?.focus();
  }

  return (
    <header className="top">
      <div className="wrap">
        <a className="brand" href="/" aria-label="neo5 home">
          <img src="/images/neo5-approved-wordmark.svg" alt="neo5" className="neo5-wordmark" />
          <small>Your way of learning.</small>
        </a>
        <nav aria-label="Main">
          <a href="/#products">Products</a>
          <a href="/#schools">Partner with Us</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
        </nav>
        <div className="top-actions">
          <button
            className="icon-btn theme"
            id="theme"
            onClick={toggleTheme}
            type="button"
            aria-label="Switch light or dark mode"
          >
            <svg
              className="moon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            <svg
              className="sun"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
            </svg>
          </button>
          <a className="btn btn-primary" href="/#get">
            Get the App
          </a>
          <button
            className="icon-btn burger"
            id="burger"
            type="button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-controls="mnav"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </div>
      <div
        className="mnav"
        id="mnav"
        hidden={!menuOpen}
        onClick={closeAfterNavigation}
        onKeyDown={closeWithEscape}
      >
        <div className="wrap">
          <a href="/#products">Products</a>
          <a href="/#schools">Partner with Us</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact</a>
          <a href="/#get">Get the App</a>
        </div>
      </div>
    </header>
  );
}
