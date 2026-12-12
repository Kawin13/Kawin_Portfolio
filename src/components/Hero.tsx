import React from 'react';
import { ArrowRight, FileText, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText, SectionReveal, StaggeredHeading } from './MotionPrimitives';
import { TechIcon } from './TechIcons';

interface HeroProps {
  hasResumePdf: boolean;
  onOpenResumeModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ hasResumePdf, onOpenResumeModal }) => {
  const repeatedIcons = [...portfolioData.heroMarqueeIcons, ...portfolioData.heroMarqueeIcons];

  return (
    <header id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__left">
            <div className="availability-pill">
              <span className="availability-dot" aria-hidden="true" />
              <span>{portfolioData.availability}</span>
            </div>

            <p className="hero__role-label">{portfolioData.role}</p>

            <StaggeredHeading as="h1" text={portfolioData.headline} />

            <SectionReveal delay={0.1}>
              <p className="hero__description">{portfolioData.heroSummary}</p>
            </SectionReveal>

            <SectionReveal delay={0.16}>
              <div className="hero__cta-row">
                <a href="#contact" className="btn btn--primary btn--md">
                  <RollingText label="Contact Me" />
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>

                {hasResumePdf ? (
                  <a
                    href={portfolioData.resumeAssetPath}
                    download="Kawin_D_Resume.pdf"
                    className="btn btn--outline btn--md"
                  >
                    <FileText size={16} aria-hidden="true" />
                    <RollingText label="Resume PDF" />
                  </a>
                ) : (
                  <button type="button" className="btn btn--outline btn--md" onClick={onOpenResumeModal}>
                    <FileText size={16} aria-hidden="true" />
                    <RollingText label="View Resume" />
                  </button>
                )}

                <div className="hero__socials" aria-label="Social Profiles">
                  <a
                    href={portfolioData.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="social-circle"
                    aria-label="Kawin.D on GitHub"
                  >
                    <Github size={17} aria-hidden="true" />
                  </a>
                  <a
                    href={portfolioData.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="social-circle"
                    aria-label="Kawin.D on LinkedIn"
                  >
                    <Linkedin size={17} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SectionReveal>

            <div className="hero__marquee-wrap" aria-label="Core Technologies">
              <div className="hero__marquee-track">
                {repeatedIcons.map((item, idx) => (
                  <div key={`${item.name}-${idx}`} className="hero-tech-tile" title={item.name}>
                    <TechIcon iconKey={item.iconKey} size={34} />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <SectionReveal delay={0.12}>
            <div className="hero__portrait-card">
              <img
                src={portfolioData.portraitUrl}
                alt={`${portfolioData.brand} portrait`}
                className="hero__portrait-img"
                width={494}
                height={426}
              />
              <div className="hero__portrait-caption">
                <strong>{portfolioData.brand}</strong>
                <span>{portfolioData.location}</span>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </header>
  );
};
