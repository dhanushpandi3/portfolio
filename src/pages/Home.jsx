import { About } from '../sections/About';
import { Certifications } from '../sections/Certifications';
import { Contact } from '../sections/Contact';
import { Education } from '../sections/Education';
import { Experience } from '../sections/Experience';
import { Hero } from '../sections/Hero';
import { InsuranceKnowledge } from '../sections/InsuranceKnowledge';
import { Projects } from '../sections/Projects';
import { Skills } from '../sections/Skills';

export function Home() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <InsuranceKnowledge />
      <Education />
      <Certifications />
      <Contact />
    </main>
  );
}
