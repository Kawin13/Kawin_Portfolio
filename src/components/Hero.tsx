import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FileText, Github, Linkedin } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import {
  FASTFOLIO_SPRING,
  FASTFOLIO_TEXT_SPRING,
  RollingText,
  SectionReveal,
  StaggeredHeading,
} from './MotionPrimitives';
import { TechIcon } from './TechIcons';

export const Hero: React.FC = () => {
  const repeatedIcons = [...portfolioData.heroMarqueeIcons, ...portfolioData.heroMarqueeIcons];
  const shouldReduceMotion = useReducedMotion();

  return (
    <header id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <div className="hero__left">
            <SectionReveal mount y={16} delay={0}>
              <div className="availability-pill">
                <span className="availability-dot" aria-hidden="true" />
                <span>{portfolioData.availability}</span>
              </div>
            </SectionReveal>

            <p className="hero__role-label">{portfolioData.role}</p>

            <StaggeredHeading as="h1" text={portfolioData.headline} mount />

            <motion.p
              className="hero__description"
              initial={shouldReduceMotion ? false : { opacity: 0.001, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={shouldReduceMotion ? { duration: 0 } : { ...FASTFOLIO_TEXT_SPRING, delay: 0.2 }}
            >
              {portfolioData.heroSummary}
            </motion.p>

            <div className="hero__cta-row">
              <SectionReveal mount y={50} delay={0.1}>
                <a href="#contact" className="btn btn--primary btn--md">
                  <RollingText label="Contact Me" />
                  <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </SectionReveal>

              <SectionReveal mount y={50} delay={0.3} className="hero__secondary-actions">
                <a
                  href={portfolioData.resumeAssetPath}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--outline btn--md"
                >
                  <FileText size={16} aria-hidden="true" />
                  <RollingText label="View Resume" />
                </a>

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
              </SectionReveal>
            </div>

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

          <motion.div
            className="hero__portrait-card"
            initial={shouldReduceMotion ? false : { opacity: 0.001, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shouldReduceMotion ? { duration: 0 } : { ...FASTFOLIO_SPRING, delay: 0.15 }}
          >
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
          </motion.div>
        </div>
      </div>
    </header>
  );
};
