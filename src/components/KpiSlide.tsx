import React from 'react';
import { Build, CountUpNumber, Hairline } from './MotionPrimitives';

interface KpiSlideProps {
  step: number;
  value: number;
  decimals?: number;
  title: string;
  detail: string;
  footnote: string;
}

export const KpiSlide: React.FC<KpiSlideProps> = ({
  step,
  value,
  decimals = 0,
  title,
  detail,
  footnote,
}) => (
  <div className="slide slide--center">
    <Build step={step} at={0} distance={28} duration={0.9}>
      <CountUpNumber
        to={value}
        decimals={decimals}
        run={step >= 0}
        delay={0.25}
        duration={1.7}
        suffix="%"
        className="stat accent"
      />
    </Build>

    <Build step={step} at={1} distance={18}>
      <h2
        style={{
          marginTop: 58,
          fontSize: 68,
          fontWeight: 600,
          letterSpacing: '-0.015em',
        }}
      >
        {title}
      </h2>
    </Build>

    <Build step={step} at={1} delay={0.18} distance={14}>
      <p className="caption" style={{ marginTop: 26, maxWidth: 1080 }}>
        {detail}
      </p>
    </Build>

    <div style={{ width: 620, marginTop: 70 }}>
      <Hairline step={step} at={2} />
    </div>

    <Build step={step} at={2} delay={0.2} distance={12}>
      <p className="footnote" style={{ marginTop: 30 }}>
        {footnote}
      </p>
    </Build>
  </div>
);
