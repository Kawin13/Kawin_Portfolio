import React from 'react';
import { portfolioData } from '../data/portfolio';
import { SectionReveal, StaggeredHeading } from './MotionPrimitives';

export const Education: React.FC = () => {
  const { educationSection } = portfolioData;

  return (
    <section id="education" className="section section--surface" aria-labelledby="education-heading">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill eyebrow-pill--dark">{educationSection.eyebrow}</span>
          <StaggeredHeading id="education-heading" as="h2" text={educationSection.heading} />
          <p className="section-subtitle">{educationSection.subtitle}</p>
        </div>

        <SectionReveal>
          <div className="education-grid">
            {educationSection.items.map((edu) => (
              <article key={edu.id} className="edu-card">
                <div className="edu-card__header">
                  <div>
                    <h3 style={{ fontSize: '22px', marginBottom: '6px' }}>{edu.institution}</h3>
                    <p style={{ fontSize: '16px', color: 'var(--text-muted)' }}>{edu.degree}</p>
                  </div>
                  <span className="edu-card__badge">{edu.duration}</span>
                </div>

                <div className="edu-card__details">
                  {edu.highlights.map((metric) => (
                    <div key={metric.label} className="edu-metric">
                      <span className="edu-metric__label">{metric.label}</span>
                      <span className="edu-metric__value">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
