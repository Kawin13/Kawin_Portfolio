import React, { useState } from 'react';
import { ArrowRight, Check, Copy, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText, SectionReveal, StaggeredHeading } from './MotionPrimitives';

export const Contact: React.FC = () => {
  const { contactSection } = portfolioData;
  const [copied, setCopied] = useState(false);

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
