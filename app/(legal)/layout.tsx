import type { ReactNode } from "react";
import { SiteFont } from "../site-font";
import "./legal.css";

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteFont weights="400;600;800" />
      {children}
    </>
  );
}
