import React from 'react';
import { motion } from 'framer-motion';
import { CLAUDE_EASE } from './MotionPrimitives';
import { STATIC_MODE } from '../utils';

/**
 * A stroke that draws itself in, the way a pen would.
 *
 * Paired with a colour shape that fades in first: colour, then form. That
 * order is what makes the drawing feel made rather than placed.
 */
export const DrawOn: React.FC<{
  d: string;
  show: boolean;
  delay?: number;
  duration?: number;
  width?: number;
}> = ({ d, show, delay = 0, duration = 1.6, width = 2.5 }) => (
  <motion.path
    d={d}
    fill="none"
    stroke="var(--slate)"
    strokeWidth={width}
    strokeLinecap="round"
    strokeLinejoin="round"
    // Normalising pathLength to 1 lets a dash offset stand in for
    // framer's pathLength, which its types will not take here.
    pathLength={1}
    strokeDasharray="1 1"
    initial={{ strokeDashoffset: STATIC_MODE ? 0 : 1 }}
    animate={{ strokeDashoffset: show || STATIC_MODE ? 0 : 1 }}
    transition={{ duration, delay, ease: CLAUDE_EASE }}
  />
);

/** The organic colour shape that sits behind the line work, deliberately off-register. */
export const Blob: React.FC<{
  d: string;
  fill: string;
  show: boolean;
  dx?: number;
  dy?: number;
  delay?: number;
}> = ({ d, fill, show, dx = 0, dy = 0, delay = 0 }) => (
  <motion.path
    d={d}
    fill={fill}
    transform={`translate(${dx} ${dy})`}
    initial={{ opacity: STATIC_MODE ? 1 : 0 }}
    animate={{ opacity: show || STATIC_MODE ? 1 : 0 }}
    transition={{ duration: 0.6, delay, ease: CLAUDE_EASE }}
  />
);
