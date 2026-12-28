import type { Metadata } from "next";
import { HomeContent } from "./home-content";

export const metadata: Metadata = {
  title: "neo5 | Your way of learning",
  description:
    "Neo explains simply, like you’re five. Academically reviewed learning, clear explanations and exam-style practice.",
};

export default function HomePage() {
  return <HomeContent quizPreview />;
}
