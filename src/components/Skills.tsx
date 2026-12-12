import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { portfolioData } from '../data/portfolio';
import { FASTFOLIO_SPRING, SectionReveal, StaggeredHeading } from './MotionPrimitives';
import { TechIcon } from './TechIcons';

export const Skills: React.FC = () => {
  const { skillsSection } = portfolioData;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="skills" className="section section--primary" aria-labelledby="skills-heading">
      <div className="container">
        <div className="section-header">
          <SectionReveal y={50}>
            <span className="eyebrow-pill eyebrow-pill--surface">{skillsSection.eyebrow}</span>
          </SectionReveal>
          <StaggeredHeading id="skills-heading" as="h2" text={skillsSection.heading} />
          <SectionReveal y={20}>
            <p className="section-subtitle">{skillsSection.subtitle}</p>
          </SectionReveal>
        </div>

        <div className="skills-groups">
          {skillsSection.categories.map((category) => (
            <div key={category.id} className="skill-group">
              <SectionReveal y={20}>
                <h3 className="skill-group__title">{category.title}</h3>
              </SectionReveal>
              <ul className="skill-pills">
                {category.skills.map((skill, skillIndex) => (
                  <motion.li
                    key={skill.name}
                    className="skill-pill"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0 }
                        : { ...FASTFOLIO_SPRING, delay: (skillIndex % 4) * 0.04 }
                    }
                  >
                    <span className="skill-pill__icon">
                      <TechIcon iconKey={skill.iconKey} size={20} />
                    </span>
                    <span>{skill.name}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
