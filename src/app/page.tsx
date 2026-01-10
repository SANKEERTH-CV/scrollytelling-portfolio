import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <ScrollyCanvas />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main >
  );
}
