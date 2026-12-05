import Header from "./header";
import Hero from "./hero";
import TrustMarquee from "./trust-marquee";
import Projects from "./projects";
import Services from "./services";
import AppDownload from "./app-download";
import Faq from "./faq";
import CallToAction from "./call-to-action";
import Footer from "./footer";
import ContactFormButton from "./contact-form-button";
import StartProject from "./start-project";
import type { LandingPageProps } from "./types";

export {
  Header,
  Hero,
  TrustMarquee,
  Projects,
  Services,
  AppDownload,
  Faq,
  CallToAction,
  Footer,
  ContactFormButton,
  StartProject,
};

export default function LandingPage({
  showHeader = true,
  showFooter = true,
}: LandingPageProps) {
  return (
    <main className="min-h-screen mesh-bg overflow-x-hidden">
      {showHeader && <Header />}
      <div className="container">
        <Hero />
      </div>
      <TrustMarquee />
      <div className="container">
        <Services />
        <AppDownload />
        <Faq />
        <CallToAction />
      </div>
      {showFooter && <Footer />}
    </main>
  );
}
