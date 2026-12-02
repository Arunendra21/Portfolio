import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Achievements from "@/components/Achievements";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import RevealObserver from "@/components/RevealObserver";
import ScrollProgress from "@/components/motion/ScrollProgress";
import CursorEffects from "@/components/motion/CursorEffects";
import Intro from "@/components/motion/Intro";
import OrbAssistant from "@/components/motion/OrbAssistant";
import { getGitHubContributions, getLeetCodeStats } from "@/lib/live";
import { FAQS, SAME_AS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { PROFILE } from "@/data/content";

// Statically rendered; live stats refresh at most once a day.
export const revalidate = 86400;

export default async function Home() {
  const [leetcode, github] = await Promise.all([getLeetCodeStats(), getGitHubContributions()]);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: SITE_NAME,
        url: SITE_URL,
        image: `${SITE_URL}/arunendra_photo.jpeg`,
        jobTitle: "AI/ML Engineer and Software Developer",
        description: PROFILE.intro,
        alumniOf: { "@type": "CollegeOrUniversity", name: PROFILE.education.institution },
        knowsAbout: ["Machine Learning", "Deep Learning", "Large Language Models", "Retrieval-Augmented Generation", "Python", "Go", "React", "Reversible Data Hiding"],
        sameAs: SAME_AS,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: "en",
        author: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#webpage`,
        url: SITE_URL,
        name: "Arunendra Tripathi - Portfolio",
        description: SITE_DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
        breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/#breadcrumb`,
        itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: SITE_URL }],
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQS.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  };

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2">
        Skip to content
      </a>
      <JsonLd data={graph} />
      <Intro />
      <ScrollProgress />
      <CursorEffects />
      <SiteHeader />
      <main id="main">
        <Hero leetcodeSolved={leetcode.total} contributions={github?.total ?? null} />
        <About />
        <Experience />
        <Projects />
        <Achievements leetcode={leetcode} github={github} />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <OrbAssistant />
      <RevealObserver />
    </>
  );
}
