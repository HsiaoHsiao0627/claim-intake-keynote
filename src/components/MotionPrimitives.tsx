import React, { useEffect, useRef, useState } from 'react';
import { motion, type MotionStyle } from 'framer-motion';
import { STATIC_MODE } from '../utils';

/**
 * Slow, soft, almost no travel. Opacity does the work of appearing;
 * movement is only a grace note. The old Keynote curve (fast start, long
 * settle) made every element feel like it was being presented.
 */
export const CLAUDE_EASE = [0.4, 0, 0.2, 1] as const;

/* ------------------------------------------------------------------ *
 * Build
 *
 * Nothing animates on a timer any more. Every element declares the
 * build step it belongs to, and the presenter advances steps with the
 * space bar. Layout is reserved up front so the page never reflows as
 * items appear.
 * ------------------------------------------------------------------ */

interface BuildProps {
  /** Build step this element belongs to. 0 = visible as the slide opens. */
  at?: number;
  /** Current build step of the slide. */
  step: number;
  /** Small stagger inside the same step, in seconds. */
  delay?: number;
  distance?: number;
  duration?: number;
  children: React.ReactNode;
  className?: string;
  style?: MotionStyle;
}

export const Build: React.FC<BuildProps> = ({
  at = 0,
  step,
  delay = 0,
  distance = 8,
  duration = 1,
  children,
  className = '',
  style,
}) => {
  const shown = STATIC_MODE || step >= at;
  if (STATIC_MODE) {
    return (
      <div className={className} style={style as React.CSSProperties}>
        {children}
      </div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: distance }}
      animate={shown ? { opacity: 1, y: 0 } : { opacity: 0, y: distance }}
      transition={{ duration, delay: shown ? delay : 0, ease: CLAUDE_EASE }}
      className={className}
      style={style}
    >
      {children}
    </motion.div>
  );
};

/** Headline reveal from behind a mask. Reserved for titles. */
interface BuildMaskProps {
  at?: number;
  step: number;
  delay?: number;
  duration?: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const BuildMask: React.FC<BuildMaskProps> = ({
  at = 0,
  step,
  delay = 0,
  duration = 1.4,
  children,
  className = '',
  style,
}) => {
  const shown = step >= at;
  if (STATIC_MODE) {
    return (
      <div style={{ paddingBottom: '0.12em', ...style }} className={className}>
        {children}
      </div>
    );
  }
  return (
    <div style={{ overflow: 'hidden', paddingBottom: '0.12em', ...style }} className={className}>
      <motion.div
        initial={{ y: '110%' }}
        animate={{ y: shown ? '0%' : '110%' }}
        transition={{ duration, delay: shown ? delay : 0, ease: CLAUDE_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
};

/* ------------------------------------------------------------------ *
 * CountUpNumber — only runs once its build step lands.
 * ------------------------------------------------------------------ */

interface CountUpNumberProps {
  to: number;
  from?: number;
  decimals?: number;
  /** Counting starts when this flips true. */
  run: boolean;
  delay?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  useGrouping?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  to,
  from = 0,
  decimals = 0,
  run,
  delay = 0.1,
  duration = 1.5,
  prefix = '',
  suffix = '',
  useGrouping = true,
  className = '',
  style,
}) => {
  const [val, setVal] = useState<number>(STATIC_MODE ? to : from);
  const started = useRef(false);

  useEffect(() => {
    if (STATIC_MODE) {
      setVal(to);
      return;
    }
    if (!run) {
      started.current = false;
      setVal(from);
      return;
    }
    if (started.current) return;
    started.current = true;

    let rafId = 0;
    let startTime: number | null = null;
    const durationMs = duration * 1000;

    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (startTime === null) startTime = now;
        const progress = Math.min((now - startTime) / durationMs, 1);
        // Exponential ease-out: no overshoot, settles visibly.
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setVal(from + (to - from) * eased);
        if (progress < 1) rafId = requestAnimationFrame(tick);
        else setVal(to);
      };
      rafId = requestAnimationFrame(tick);
    }, delay * 1000);

    return () => {
      window.clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [run, to, from, delay, duration]);

  return (
    <span className={className} style={style}>
      {prefix}
      {val.toLocaleString('en-US', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping,
      })}
      {suffix}
    </span>
  );
};

/* ------------------------------------------------------------------ *
 * Hairline — a rule that draws itself in. Apple uses these constantly.
 * ------------------------------------------------------------------ */

interface HairlineProps {
  at?: number;
  step: number;
  delay?: number;
  color?: string;
  width?: number | string;
  style?: MotionStyle;
}

export const Hairline: React.FC<HairlineProps> = ({
  at = 0,
  step,
  delay = 0,
  color = 'var(--hair)',
  width = '100%',
  style,
}) => {
  const shown = STATIC_MODE || step >= at;
  return (
    <motion.div
      initial={{ scaleX: STATIC_MODE ? 1 : 0 }}
      animate={{ scaleX: shown ? 1 : 0 }}
      transition={{ duration: 1.2, delay: shown ? delay : 0, ease: CLAUDE_EASE }}
      style={{ width, height: 1, background: color, transformOrigin: 'left center', ...style }}
    />
  );
};
