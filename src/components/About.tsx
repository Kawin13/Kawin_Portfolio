import React from 'react';
import { portfolioData } from '../data/portfolio';
import { SectionReveal, StaggeredHeading } from './MotionPrimitives';

export const About: React.FC = () => {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section--surface" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header">
          <SectionReveal y={50}>
            <span className="eyebrow-pill eyebrow-pill--dark">{about.eyebrow}</span>
          </SectionReveal>
          <StaggeredHeading id="about-heading" as="h2" text={about.heading} />
          {about.subtitle && (
            <SectionReveal y={20}>
              <p className="section-subtitle">{about.subtitle}</p>
            </SectionReveal>
          )}
        </div>

        <SectionReveal y={50}>
          <div className="about-grid">
            <div className="about-card">
              <div className="about-card__paragraphs">
                {about.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    style={{
                      color: index === 0 ? 'rgba(255, 255, 255, 0.86)' : 'var(--text-muted)',
                    }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="about-card__seeking">
                <span className="about-card__seeking-label">Seeking</span>
                <ul className="about-card__seeking-list" aria-label="Target internship roles">
                  {about.seekingRoles.map((role) => (
                    <li key={role} className="about-seeking-pill">
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="about-highlights">
              {about.highlights.map((item) => (
                <div key={item.label} className="about-stat-item">
                  <span className="about-stat-item__label">{item.label}</span>
                  <span className="about-stat-item__value">{item.value}</span>
                  {item.sub && <span className="about-stat-item__sub">{item.sub}</span>}
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
