import { SiteFont } from "../site-font";
import "./home.css";
import { SiteHeader } from "./components/site-header";
import { SiteFooter } from "./components/site-footer";
import { Hero } from "./components/hero";
import { InsideTheApp } from "./components/inside-the-app";
import { Quality } from "./components/quality";
import { TryQuestion } from "./components/try-question";
import { SchoolsAndCareers } from "./components/schools-and-careers";
import { GetTheApp } from "./components/get-the-app";
import { Credibility, Ecosystem, Reviews, LaunchFAQ } from "./components/neo5-sections";
export function HomeContent({ quizPreview = false }: { quizPreview?: boolean }) { return <><SiteFont weights="400;500;600;700;800"/><SiteHeader/><main id="top" className="quiz-preview"><Hero quizPreview={quizPreview}/><Credibility/><Quality expandedReview={quizPreview}/><InsideTheApp expandedReview={quizPreview}/><TryQuestion showLaunchAction={quizPreview}/><Reviews/><Ecosystem/><SchoolsAndCareers refinedPhoto={quizPreview}/><LaunchFAQ/><GetTheApp showLaunchUpdates={quizPreview}/></main><SiteFooter/></>; }
