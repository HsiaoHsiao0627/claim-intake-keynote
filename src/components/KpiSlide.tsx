import React from 'react';
import { Build, Hairline } from './MotionPrimitives';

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
    <Build step={step} at={0} distance={0} duration={1.3}>
      <span className="stat accent">{value.toFixed(decimals)}%</span>
    </Build>

    {/* The rule drawing itself in carries the emphasis the counting used to. */}
    <div style={{ width: 360, marginTop: 40 }}>
      <Hairline step={step} at={0} delay={0.7} color="var(--accent)" />
    </div>

    <Build step={step} at={1} distance={18}>
      <h2
        style={{
          marginTop: 46,
          fontSize: 68,
          fontWeight: 500,
          letterSpacing: '-0.01em',
        }}
      >
        {title}
      </h2>
    </Build>

    <Build step={step} at={1} delay={0.18} distance={14}>
      <p className="caption" style={{ marginTop: 26, maxWidth: 1280 }}>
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
