import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText, SectionReveal, StaggeredHeading } from './MotionPrimitives';

const CTA_MEDIA_SPRING = {
  type: 'spring' as const,
  bounce: 0,
  delay: 0.7,
  duration: 1.8,
};

export const Contact: React.FC = () => {
  const { contactSection } = portfolioData;
  const [copied, setCopied] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${portfolioData.email}`;
    }
  };

  return (
    <section id="contact" className="section section--surface" aria-labelledby="contact-heading">
      <div className="container">
        <SectionReveal y={50}>
          <div className="contact-banner">
            <motion.div
              className="contact-banner__bg"
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scale: 1.1 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={shouldReduceMotion ? { duration: 0 } : CTA_MEDIA_SPRING}
            >
              <img src="/images/contact-bg.png" alt="" className="contact-banner__img" loading="lazy" />
            </motion.div>
            <div className="contact-banner__overlay" aria-hidden="true" />

            <div className="contact-banner__content">
              <SectionReveal y={50}>
                <span className="eyebrow-pill eyebrow-pill--surface">{contactSection.eyebrow}</span>
              </SectionReveal>
              <StaggeredHeading id="contact-heading" as="h2" text={contactSection.heading} />
              <SectionReveal y={20}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
                  {contactSection.paragraphs.map((paragraph, index) => (
                    <p key={index} className="contact-banner__subtitle">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </SectionReveal>

              <SectionReveal y={50} delay={0.1}>
                <div className="contact-banner__actions">
                  <a href={`mailto:${portfolioData.email}`} className="btn btn--primary btn--md">
                    <RollingText label="Send an Email" />
                    <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
                  </a>

                  <button type="button" className="btn btn--outline btn--md" onClick={handleCopyEmail}>
                    {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
                    <RollingText label={copied ? 'Email Copied' : 'Copy Email'} />
                  </button>
                </div>
              </SectionReveal>
            </div>
          </div>

          <div className="contact-grid">
            <a href={`mailto:${portfolioData.email}`} className="contact-item">
              <span className="contact-item__label">
                <Mail size={12} aria-hidden="true" />
                Email
              </span>
              <span className="contact-item__value">{portfolioData.email}</span>
            </a>

            <a href={`tel:${portfolioData.phone.replace(/\s+/g, '')}`} className="contact-item">
              <span className="contact-item__label">
                <Phone size={12} aria-hidden="true" />
                Phone
              </span>
              <span className="contact-item__value">{portfolioData.phone}</span>
            </a>

            <a
              href={portfolioData.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span className="contact-item__label">
                <Linkedin size={12} aria-hidden="true" />
                LinkedIn
              </span>
              <span className="contact-item__value">kawin-dharmaraj-279319273</span>
            </a>

            <a
              href={portfolioData.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <span className="contact-item__label">
                <Github size={12} aria-hidden="true" />
                GitHub
              </span>
              <span className="contact-item__value">github.com/Kawin13</span>
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};
