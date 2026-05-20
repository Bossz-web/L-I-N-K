import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Web3 from "@/components/Web3";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollRevealProvider from "@/components/ScrollRevealProvider";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <ScrollRevealProvider>
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experience />
          {/* <Web3 /> */}
          <Contact />
        </main>
        <Footer />
      </ScrollRevealProvider>
    </>
  );
}
