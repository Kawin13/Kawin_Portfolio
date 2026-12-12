import React, { useState, useEffect } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { RollingText } from './MotionPrimitives';

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Education', href: '#education', id: 'education' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const sectionIds = ['about', 'skills', 'projects', 'experience', 'education', 'certifications', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <>
      <nav className="navbar" aria-label="Primary Navigation">
        <div className="navbar__inner">
          <a href="#top" className="brand-link" onClick={handleBrandClick}>
            <span className="brand-link__avatar-wrap">
              <img
                src={portfolioData.avatarUrl}
                alt={`${portfolioData.brand} profile avatar`}
                className="brand-link__avatar"
                width={40}
                height={40}
              />
            </span>
            <h6>{portfolioData.brand}</h6>
          </a>

          <ul className="navbar__links">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`nav-link${activeSection === item.id ? ' nav-link--active' : ''}`}
                >
                  <RollingText label={item.label} />
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar__actions">
            <a href="#contact" className="btn btn--primary btn--sm">
              <RollingText label="Contact Me" />
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </div>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="mobile-drawer__link"
              onClick={handleLinkClick}
            >
              {item.label}
            </a>
          ))}
          <a href="#certifications" className="mobile-drawer__link" onClick={handleLinkClick}>
            Certifications
          </a>
          <a
            href="#contact"
            className="btn btn--primary btn--sm"
            style={{ alignSelf: 'flex-start', marginTop: '6px' }}
            onClick={handleLinkClick}
          >
            <span>Contact Me</span>
            <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      )}
    </>
  );
};
