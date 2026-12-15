import Navbar from "@/components/Navbar";
import Hero3D from "@/components/Hero3D";
import Hero from "@/components/Hero";
import Education from "@/components/Education";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Certificates from "@/components/Certificates";
import ResumeSection from "@/components/ResumeSection";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollSection from "@/components/ScrollSection";

export default function Home() {
  return (
    <SmoothScroll>
      <Navbar />
      <main className="min-h-screen">
        <Hero3D />

        <div className="relative z-10">
          <Hero />

          <div className="relative bg-gradient-to-b from-[#0A1828]/45 via-[#081320]/68 to-[#050c15]/82">
            <ScrollSection>
              <About />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#EC4186]/30 to-transparent max-w-4xl mx-auto" />

            <ScrollSection>
              <Education />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#C8ABE6]/30 to-transparent max-w-4xl mx-auto" />

            <ScrollSection>
              <Skills />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#6EB8E1]/30 to-transparent max-w-6xl mx-auto" />

            <ScrollSection>
              <Projects />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#EE544A]/30 to-transparent max-w-6xl mx-auto" />

            <ScrollSection>
              <Experience />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#D6E6F2]/25 to-transparent max-w-4xl mx-auto" />

            <ScrollSection>
              <Certificates />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#C8ABE6]/30 to-transparent max-w-4xl mx-auto" />

            <ScrollSection>
              <ResumeSection />
            </ScrollSection>
            <div className="h-px bg-gradient-to-r from-transparent via-[#EC4186]/30 to-transparent max-w-6xl mx-auto" />

            <ScrollSection>
              <Contact />
            </ScrollSection>
            <Footer />
          </div>
        </div>
      </main>
    </SmoothScroll>
  );
}
