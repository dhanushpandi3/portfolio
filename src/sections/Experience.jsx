import { ExperienceTimeline } from '../components/ExperienceTimeline';
import { SectionTitle } from '../components/SectionTitle';
import { experienceData } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Career Journey"
          title="Professional Experience"
          subtitle="Hands-on industry internship applying full stack development and database integration."
        />

        <ExperienceTimeline items={experienceData} />
      </div>
    </section>
  );
}
