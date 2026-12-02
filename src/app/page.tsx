import ScrollProgress from "@/components/ScrollProgress";
import CustomCursor from "@/components/CustomCursor";
import GlowingMouseTrail from "@/components/GlowingMouseTrail";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Achievements from "@/components/Achievements";
import TerminalContact from "@/components/TerminalContact";
import Footer from "@/components/Footer";
import OrbAssistant from "@/components/OrbAssistant";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { FAQS, SAME_AS, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// Server component: the full page HTML is rendered on the server, so search
// engines get all content in the first response (no JS-only boot screen).
export default function Home() {
  const person = {
    "@type": "Person",
    "@id": `${SITE_URL}/#person`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/arunendra_photo.jpeg`,
    jobTitle: "Full Stack & Go Software Engineer, AI/ML Researcher",
    description:
      "B.Tech Computer Science and Engineering student at IIIT Manipur building Go + Fiber backends, React/Next.js frontends and AI systems; research intern at IIIT Vadodara and NIT Warangal; Kaggle Bronze Medalist.",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Indian Institute of Information Technology, Manipur",
    },
    knowsAbout: ["Go", "Golang", "Next.js", "React", "TypeScript", "Machine Learning", "Reversible Data Hiding", "Image Security"],
    sameAs: SAME_AS,
  };

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      person,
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
        mainEntity: FAQS.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-cyber-black text-foreground selection:bg-cyber-cyan/30">
      <JsonLd data={graph} />
      <ScrollProgress />
      <CustomCursor />
      <GlowingMouseTrail />
      <Navbar />

      <main className="relative w-full overflow-x-hidden">
        <Hero />
        <About />
        <TechStack />
        <Projects />
        <Experience />
        <Achievements />
        <Faq />
        <TerminalContact />
      </main>

      <OrbAssistant />
      <Footer />
    </div>
  );
}
