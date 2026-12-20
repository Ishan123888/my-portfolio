import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Section from "../components/Section";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import GitHubSection from "../components/GitHubSection";
import Education from "../components/Education";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Section id="projects" title="Featured Projects" sub="Open a project for features and tech details. Live demos are linked where they exist.">
        <Projects />
      </Section>
      <Section id="skills" title="Technical Skills" sub="Grouped by area, with no percentage bars.">
        <Skills />
        <div className="mt-10">
          <h3 className="mb-4 text-lg font-semibold">GitHub</h3>
          <GitHubSection />
        </div>
      </Section>
      <Section id="education" title="Education & Certifications">
        <Education />
      </Section>
      <Section id="contact" title="Get In Touch">
        <Contact />
      </Section>
    </>
  );
}
