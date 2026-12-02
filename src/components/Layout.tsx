import React from 'react';
import { Build, BuildMask } from './MotionPrimitives';

export interface SlideProps {
  step: number;
}

/* ------------------------------------------------------------------ *
 * TitledSlide — headline at the top, content centred in the space
 * underneath. The headline is always build step 0.
 * ------------------------------------------------------------------ */

interface TitledSlideProps {
  step: number;
  headline: React.ReactNode;
  lede?: React.ReactNode;
  /** Vertical rhythm under the headline block. */
  gap?: number;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export const TitledSlide: React.FC<TitledSlideProps> = ({
  step,
  headline,
  lede,
  gap = 88,
  children,
  footer,
}) => (
  <div className="slide">
    <div className="slide__head" style={{ marginBottom: gap }}>
      <BuildMask step={step} at={0} duration={1.05}>
        <h2 className="headline">{headline}</h2>
      </BuildMask>
      {lede && (
        <Build step={step} at={0} delay={0.22} distance={16}>
          <p className="lede" style={{ marginTop: 24, maxWidth: 1240 }}>
            {lede}
          </p>
        </Build>
      )}
    </div>

    <div className="slide__body">{children}</div>

    {footer && <div className="slide__foot">{footer}</div>}
  </div>
);

/* ------------------------------------------------------------------ *
 * CenterSlide — full-bleed statement. Nothing but words on black.
 * ------------------------------------------------------------------ */

export const CenterSlide: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="slide slide--center">{children}</div>
);

/* ------------------------------------------------------------------ *
 * Row — one hairline-separated line item.
 * ------------------------------------------------------------------ */

interface RowProps {
  step: number;
  at: number;
  marker?: React.ReactNode;
  title: React.ReactNode;
  desc?: React.ReactNode;
  trail?: React.ReactNode;
  accent?: boolean;
}

export const Row: React.FC<RowProps> = ({ step, at, marker, title, desc, trail, accent }) => (
  <Build step={step} at={at} distance={20}>
    <div className="row">
      {marker !== undefined && (
        <div className="row__marker" style={accent ? { color: 'var(--accent)' } : undefined}>
          {marker}
        </div>
      )}
      <div style={{ minWidth: 0 }}>
        <div className="row__title" style={accent ? { color: 'var(--accent)' } : undefined}>
          {title}
        </div>
        {desc && <div className="row__desc">{desc}</div>}
      </div>
      {trail && <div className="row__trail">{trail}</div>}
    </div>
  </Build>
);

/* ------------------------------------------------------------------ *
 * TeamLine — the credit that sits at the foot of the cover and close.
 * ------------------------------------------------------------------ */

export const TeamLine: React.FC = () => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      gap: 18,
      fontSize: 26,
      color: 'var(--ink-3)',
    }}
  >
    <span style={{ color: 'var(--ink-2)', fontWeight: 500 }}>理賠玲錯誤，一定喬到斌果</span>
    <span style={{ color: 'var(--hair)' }}>|</span>
    <span>東吳大學　資管四A 蕭姵萱　×　財精三A 蔡盛棋</span>
  </div>
);
