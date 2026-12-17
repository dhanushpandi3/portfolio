import { SectionTitle } from '../components/SectionTitle';
import { SkillCard } from '../components/SkillCard';
import { skillCategories } from '../data/portfolioData';

export function Skills() {
  return (
    <section id="skills" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Capabilities"
          title="Technical Expertise"
          subtitle="Technologies, frameworks, and tools I work with across backend, frontend, databases, and AI workflows."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
