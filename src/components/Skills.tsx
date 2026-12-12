import React from 'react';
import { portfolioData } from '../data/portfolio';
import { SectionReveal, StaggeredHeading } from './MotionPrimitives';
import { TechIcon } from './TechIcons';

export const Skills: React.FC = () => {
  const { skillsSection } = portfolioData;

  return (
    <section id="skills" className="section section--primary" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill eyebrow-pill--surface">{skillsSection.eyebrow}</span>
          <StaggeredHeading id="skills-heading" as="h2" text={skillsSection.heading} />
          <p className="section-subtitle">{skillsSection.subtitle}</p>
        </div>

        <SectionReveal>
          <div className="skills-groups">
            {skillsSection.categories.map((category) => (
              <div key={category.id} className="skill-group">
                <h3 className="skill-group__title">{category.title}</h3>
                <ul className="skill-pills">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="skill-pill">
                      <span className="skill-pill__icon">
                        <TechIcon iconKey={skill.iconKey} size={20} />
                      </span>
                      <span>{skill.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
