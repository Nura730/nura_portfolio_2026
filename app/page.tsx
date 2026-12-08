
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SkillsTicker from "@/components/SkillsTicker";
import MoreProjects from "@/components/MoreProjects";
import Chatbot from "@/components/Chatbot";
export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f3ef] text-[#171717]">
  <Navbar />

  <Hero />
  <Services />
  <Experience />
  <About />
<Projects />
<SkillsTicker />
<MoreProjects />
<Contact />
<Footer />
<Chatbot />
</main>
  );
}
