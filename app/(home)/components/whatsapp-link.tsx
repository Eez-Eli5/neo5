"use client";

import { useState } from "react";

export function WhatsAppLink({ url }: { url: string }) {
  const [noticeVisible, setNoticeVisible] = useState(false);

  if (url) {
    return (
      <a className="btn btn-ghost" href={url} target="_blank" rel="noopener">
        Get launch news on WhatsApp
      </a>
    );
  }

  return (
    <>
      <a
        className="btn btn-ghost"
        href="#get"
        aria-controls="soon-note"
        aria-expanded={noticeVisible}
        onClick={(event) => {
          event.preventDefault();
          setNoticeVisible(true);
        }}
      >
        Get launch news on WhatsApp
      </a>
      <p className="note" id="soon-note" hidden={!noticeVisible}>
        Link coming this week.
      </p>
    </>
  );
}
