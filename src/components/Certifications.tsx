import React from 'react';
import { Award, Trophy } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { SectionReveal, StaggeredHeading } from './MotionPrimitives';

export const Certifications: React.FC = () => {
  const { certificationsSection } = portfolioData;
  const nonFeaturedCount = certificationsSection.certifications.filter((c) => !c.featured).length;

  return (
    <section
      id="certifications"
      className="section section--primary"
      aria-labelledby="certifications-heading"
    >
      <div className="container">
        <div className="section-header">
          <SectionReveal y={50}>
            <span className="eyebrow-pill eyebrow-pill--surface">{certificationsSection.eyebrow}</span>
          </SectionReveal>
          <StaggeredHeading id="certifications-heading" as="h2" text={certificationsSection.heading} />
          <SectionReveal y={20}>
            <p className="section-subtitle">{certificationsSection.subtitle}</p>
          </SectionReveal>
        </div>

        <SectionReveal y={50}>
          <div className="certs-grid">
            {certificationsSection.certifications.map((cert, index) => {
              const isSpanning =
                Boolean(cert.featured) ||
                (index === certificationsSection.certifications.length - 1 &&
                  nonFeaturedCount % 2 === 1);

              return (
              <article
                key={cert.id}
                className={`cert-card${isSpanning ? ' cert-card--featured' : ''}`}
              >
                <div className="cert-card__top">
                  <div>
                    <span className="cert-card__issuer">{cert.issuer}</span>
                    <h3 style={{ fontSize: '22px', marginTop: '4px' }}>{cert.title}</h3>
                  </div>
                  {cert.badge && <span className="cert-card__score">{cert.badge}</span>}
                </div>

                {cert.period && (
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: 'var(--text-tertiary)' }}>
                    {cert.period}
                  </p>
                )}

                {cert.details && (
                  <p style={{ fontSize: '15px', color: 'var(--text-muted)' }}>{cert.details}</p>
                )}

                <ul className="cert-card__list">
                  {cert.items.map((item) => (
                    <li key={item} className="project-tag">
                      <Award
                        size={11}
                        style={{ display: 'inline', marginRight: '5px', verticalAlign: '-1px' }}
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
              );
            })}
          </div>

          <div className="hackathons-strip">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Trophy size={18} style={{ color: 'var(--text-primary)' }} aria-hidden="true" />
              <h3 style={{ fontSize: '20px' }}>Technical Participation &amp; Hackathons</h3>
            </div>
            <ul className="hackathons-strip__items">
              {certificationsSection.hackathons.map((event) => (
                <li key={event}>{event}</li>
              ))}
            </ul>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
