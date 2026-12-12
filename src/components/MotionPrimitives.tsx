import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

export const FASTFOLIO_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 70,
  mass: 1,
};

export const FASTFOLIO_TEXT_SPRING = {
  type: 'spring' as const,
  bounce: 0,
  duration: 0.4,
};

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  mount?: boolean;
}

export const SectionReveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y = 50,
  mount = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  if (mount) {
    return (
      <motion.div
        className={className}
        initial={{ opacity: 0.001, y }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...FASTFOLIO_SPRING, delay }}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...FASTFOLIO_SPRING, delay }}
    >
      {children}
    </motion.div>
  );
};

interface StaggeredTextProps {
  id?: string;
  text: string;
  as?: 'h1' | 'h2';
  className?: string;
  mount?: boolean;
}

export const StaggeredHeading: React.FC<StaggeredTextProps> = ({
  id,
  text,
  as = 'h2',
  className,
  mount = false,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const lines = text.split('\n');
  const accessibleText = text.replace(/\n+/g, ' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={className} aria-label={accessibleText}>
        {lines.map((line, lineIndex) => (
          <React.Fragment key={lineIndex}>
            {line}
            {lineIndex < lines.length - 1 && <br />}
          </React.Fragment>
        ))}
      </Tag>
    );
  }

  let runningIndex = 0;

  return (
    <Tag id={id} className={className} aria-label={accessibleText}>
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} style={{ display: 'block' }} aria-hidden="true">
          {line.split(' ').map((word, wordIndex, lineWords) => (
            <span
              key={`${word}-${wordIndex}`}
              style={{
                display: 'inline-block',
                whiteSpace: 'nowrap',
                marginRight: wordIndex < lineWords.length - 1 ? '0.26em' : undefined,
              }}
            >
              {word.split('').map((char, charIndex) => {
                const delay = runningIndex * 0.016;
                runningIndex += 1;
                const targetState = { opacity: 1, y: 0, filter: 'blur(0px)' };

                return (
                  <motion.span
                    key={`${char}-${charIndex}`}
                    style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
                    initial={{ opacity: 0.001, y: 10, filter: 'blur(10px)' }}
                    animate={mount ? targetState : undefined}
                    whileInView={mount ? undefined : targetState}
                    viewport={mount ? undefined : { once: true, amount: 0.35 }}
                    transition={{
                      ...FASTFOLIO_TEXT_SPRING,
                      delay,
                    }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
};

interface RollingTextProps {
  label: string;
}

export const RollingText: React.FC<RollingTextProps> = ({ label }) => (
  <span className="rolling-text">
    <span className="rolling-text__track">
      <span className="rolling-text__item">{label}</span>
      <span className="rolling-text__item" aria-hidden="true">
        {label}
      </span>
    </span>
  </span>
);
