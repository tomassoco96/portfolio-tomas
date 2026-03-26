import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CaseStudies from "@/components/CaseStudies";
import ChatbotDemo from "@/components/ChatbotDemo";
import About from "@/components/About";
import Contact from "@/components/Contact";
import FloatingCTA from "@/components/FloatingCTA";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <ChatbotDemo />
        <About />
        <Contact />
      </main>
      <FloatingCTA />
    </div>
  );
}
