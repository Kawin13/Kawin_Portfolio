import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        backgroundColor: 'rgba(0, 0, 0, 0.78)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '85vh',
          overflowY: 'auto',
          backgroundColor: '#141414',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: '28px',
          display: 'flex',
          flexDirection: 'column',
          gap: '18px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px' }}>
          <div>
            <span className="eyebrow-pill eyebrow-pill--surface">RESUME SUMMARY</span>
            <h3 id="resume-modal-title" style={{ marginTop: '8px', fontSize: '24px' }}>
              {portfolioData.fullName} — {portfolioData.role}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resume summary"
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '100px',
              border: '1px solid rgba(255,255,255,0.15)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--text-tertiary)', lineHeight: 1.5 }}>
          PDF download is wired to <code style={{ color: '#fff' }}>public/resume/Kawin_D_Resume.pdf</code>.
          Place your resume PDF at that path to enable one-click PDF downloads directly from the Hero and Experience buttons.
        </p>

        <div
          style={{
            backgroundColor: '#181818',
            border: '1px solid var(--border-hairline)',
            borderRadius: '14px',
            padding: '18px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            fontSize: '14px',
          }}
        >
          <strong style={{ color: '#fff' }}>Education</strong>
          <span style={{ color: 'var(--text-muted)' }}>
            VSB Engineering College, Karur — B.Tech Artificial Intelligence &amp; Data Science (2024–2028) • CGPA 7.87 / 10
          </span>
          <strong style={{ color: '#fff', marginTop: '6px' }}>Internships</strong>
          {portfolioData.experienceSection.items.map((exp) => (
            <span key={exp.id} style={{ color: 'var(--text-muted)' }}>
              {exp.company} — {exp.role} ({exp.duration})
            </span>
          ))}
          <strong style={{ color: '#fff', marginTop: '6px' }}>Contact</strong>
          <span style={{ color: 'var(--text-muted)' }}>
            {portfolioData.email} • {portfolioData.phone} • {portfolioData.location}
          </span>
        </div>
      </div>
    </div>
  );
};
