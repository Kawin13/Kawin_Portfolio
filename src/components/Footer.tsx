import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText } from './MotionPrimitives';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
];

export const Footer: React.FC = () => {
  const handleScrollTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <a href="#top" className="brand-link" onClick={handleScrollTop}>
              <span className="brand-link__avatar-wrap">
                <img
                  src={portfolioData.avatarUrl}
                  alt={`${portfolioData.brand} avatar`}
                  className="brand-link__avatar"
                  width={40}
                  height={40}
                />
              </span>
              <h6>{portfolioData.brand}</h6>
            </a>
            <p className="footer__bio">{portfolioData.footer.bio}</p>
            <div className="footer__socials" aria-label="Footer Social Links">
              <a
                href={portfolioData.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label="GitHub Profile"
              >
                <Github size={17} aria-hidden="true" />
              </a>
              <a
                href={portfolioData.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="social-circle"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={17} aria-hidden="true" />
              </a>
              <a
                href={`mailto:${portfolioData.email}`}
                className="social-circle"
                aria-label="Send Email"
              >
                <Mail size={17} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav className="footer__nav" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="footer-nav-link">
                <RollingText label={link.label} />
              </a>
            ))}
          </nav>
        </div>

        <div className="footer__bottom">{portfolioData.footer.copyright}</div>
      </div>
    </footer>
  );
};
