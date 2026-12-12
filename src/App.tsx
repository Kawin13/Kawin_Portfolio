import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { Education } from './components/Education';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { portfolioData } from './data/portfolio';

export const App: React.FC = () => {
  const [hasResumePdf, setHasResumePdf] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  useEffect(() => {
    let active = true;
    fetch(portfolioData.resumeAssetPath, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (active && res.ok && contentType.includes('pdf')) {
          setHasResumePdf(true);
        }
      })
      .catch(() => {
        // Resume PDF not yet placed in public/resume/
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero hasResumePdf={hasResumePdf} onOpenResumeModal={() => setResumeModalOpen(true)} />
        <About />
        <Skills />
        <Projects />
        <Experience hasResumePdf={hasResumePdf} onOpenResumeModal={() => setResumeModalOpen(true)} />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <Footer />
      <ResumeModal open={resumeModalOpen} onClose={() => setResumeModalOpen(false)} />
    </MotionConfig>
  );
};

export default App;
