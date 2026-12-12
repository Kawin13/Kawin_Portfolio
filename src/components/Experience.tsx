import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { FASTFOLIO_SPRING, RollingText, SectionReveal, StaggeredHeading } from './MotionPrimitives';

const ACCORDION_SPRING = {
  type: 'spring' as const,
  bounce: 0,
  duration: 0.7,
};

export const Experience: React.FC = () => {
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
          <SectionReveal y={50}>
            <span className="eyebrow-pill eyebrow-pill--surface">{experienceSection.eyebrow}</span>
          </SectionReveal>
          <StaggeredHeading id="experience-heading" as="h2" text={experienceSection.heading} />
          <SectionReveal y={20}>
            <p className="section-subtitle">{experienceSection.subtitle}</p>
          </SectionReveal>
        </div>

        <div className="experience-list">
          {experienceSection.items.map((item, index) => {
            const isOpen = Boolean(openIds[item.id]);

            return (
              <motion.article
                key={item.id}
                className={`exp-card${isOpen ? ' exp-card--open' : ''}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={
                  shouldReduceMotion ? { duration: 0 } : { ...FASTFOLIO_SPRING, delay: index * 0.08 }
                }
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
                        transition={shouldReduceMotion ? { duration: 0 } : ACCORDION_SPRING}
                      >
                        <div style={{ paddingTop: '16px', paddingBottom: '18px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                          {item.summary && (
                            <p style={{ fontSize: '15.5px', fontWeight: 400, lineHeight: 1.6, color: 'rgba(255,255,255,0.74)' }}>
                              {item.summary}
                            </p>
                          )}
                          {item.bullets.length > 0 && (
                            <ul className="exp-card__bullets" style={{ paddingTop: 0, paddingBottom: 0 }}>
                              {item.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                              ))}
                            </ul>
                          )}
                        </div>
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
              </motion.article>
            );
          })}
        </div>

        <SectionReveal y={50}>
          <div className="experience-cta">
            <a
              href={portfolioData.resumeAssetPath}
              download="Kawin_D_Resume.pdf"
              className="btn btn--primary btn--md"
            >
              <RollingText label="Download My CV" />
              <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
