import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const SectionReveal: React.FC<RevealProps> = ({ children, className, delay = 0 }) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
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
}

export const StaggeredHeading: React.FC<StaggeredTextProps> = ({
  id,
  text,
  as = 'h2',
  className,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (shouldReduceMotion) {
    return (
      <Tag id={id} className={className}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag id={id} className={className} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span
          key={`${word}-${wordIndex}`}
          style={{ display: 'inline-block', whiteSpace: 'nowrap', marginRight: '0.26em' }}
          aria-hidden="true"
        >
          {word.split('').map((char, charIndex) => (
            <motion.span
              key={`${char}-${charIndex}`}
              style={{ display: 'inline-block' }}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{
                duration: 0.36,
                delay: (wordIndex * 4 + charIndex) * 0.014,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {char}
            </motion.span>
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
