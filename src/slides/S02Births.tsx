import React from 'react';
import { Build, CountUpNumber, Hairline } from '../components/MotionPrimitives';
import { CenterSlide, type SlideProps } from '../components/Layout';

/** Build order: label, then the number it belongs to, then the kicker. */
export const S02Births: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    <Build step={step} at={0} distance={16}>
      <p className="caption" style={{ marginBottom: 40 }}>
        2025 年台灣新生兒數，十年之內減半
      </p>
    </Build>

    <Build step={step} at={1} distance={28} duration={0.9}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
        <CountUpNumber
          to={10.78}
          from={21.38}
          decimals={2}
          run={step >= 1}
          delay={0.2}
          duration={1.9}
          className="stat accent"
        />
        <span style={{ fontSize: 125, fontWeight: 500, color: 'var(--accent)' }}>萬</span>
      </div>
    </Build>

    <div style={{ width: 880, marginTop: 72 }}>
      <Hairline step={step} at={2} />
    </div>

    <Build step={step} at={2} delay={0.2} distance={16}>
      <p className="footnote" style={{ marginTop: 38, fontSize: 32 }}>
        國發會推估：2028 年人口紅利結束，2030 年工作年齡人口再減{' '}
        <span style={{ color: 'var(--ink-1)' }}>123 萬</span>
      </p>
    </Build>
  </CenterSlide>
);
