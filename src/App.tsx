import Header from "./components/Header";
import Hero from "./components/Hero";
import { About, LearningLog, CtaBand } from "./components/Sections";
import Achievements from "./components/Achievements";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Interests from "./components/Interests";
import Footer from "./components/Footer";
import IdleFireflies from "./components/IdleFireflies";
import { useReveal, useScrollProgress } from "./hooks";


export default function App() {
  useReveal();
  const progress = useScrollProgress();

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <Header />
      <IdleFireflies />
      <main id="main">
        <Hero />
        <About />
        <Achievements />
        <Education />
        <Skills />
        <Projects />
        <Interests />
        <LearningLog />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}