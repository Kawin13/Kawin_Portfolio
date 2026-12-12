import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText, SectionReveal, StaggeredHeading } from './MotionPrimitives';

interface ExperienceProps {
  hasResumePdf: boolean;
  onOpenResumeModal: () => void;
}

export const Experience: React.FC<ExperienceProps> = ({ hasResumePdf, onOpenResumeModal }) => {
  const { experienceSection } = portfolioData;
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({
    [experienceSection.items[0].id]: true,
  });
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="section section--primary" aria-labelledby="experience-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill eyebrow-pill--surface">{experienceSection.eyebrow}</span>
          <StaggeredHeading id="experience-heading" as="h2" text={experienceSection.heading} />
          <p className="section-subtitle">{experienceSection.subtitle}</p>
        </div>

        <SectionReveal>
          <div className="experience-list">
            {experienceSection.items.map((item) => {
              const isOpen = Boolean(openIds[item.id]);

              return (
                <article
                  key={item.id}
                  className={`exp-card${isOpen ? ' exp-card--open' : ''}`}
                >
                  <button
                    type="button"
                    className="exp-card__trigger"
                    aria-expanded={isOpen}
                    aria-controls={`exp-panel-${item.id}`}
                    onClick={() => toggleItem(item.id)}
                  >
                    <div className="exp-card__top">
                      <div className="exp-card__role">
                        <h4>
                          {item.role} — {item.company}
                        </h4>
                        {item.mode && <span className="exp-card__submeta">{item.mode}</span>}
                      </div>
                      <span className="exp-card__date">{item.duration}</span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`exp-panel-${item.id}`}
                          className="exp-card__content"
                          initial={shouldReduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <ul className="exp-card__bullets">
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                          <div className="exp-card__tags">
                            {item.technologies.map((tech) => (
                              <span key={tech} className="project-tag">
                                {tech}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <span className="exp-card__arrow" aria-hidden="true">
                      <ArrowDown size={15} />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        </SectionReveal>

        <div className="experience-cta">
          {hasResumePdf ? (
            <a
              href={portfolioData.resumeAssetPath}
              download="Kawin_D_Resume.pdf"
              className="btn btn--primary btn--md"
            >
              <RollingText label="Download My CV" />
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          ) : (
            <button type="button" className="btn btn--primary btn--md" onClick={onOpenResumeModal}>
              <RollingText label="View Full Resume" />
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
