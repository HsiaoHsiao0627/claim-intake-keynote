import React from 'react';
import { Build, BuildMask } from '../components/MotionPrimitives';
import { CenterSlide, TeamLine, type SlideProps } from '../components/Layout';
import { Illustration } from '../components/Illustration';

export const S18Close: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    <Illustration
      name="balance"
      show={step >= 0}
      width={272}
      tint="sage"
      delay={0.4}
      style={{ marginBottom: 46 }}
    />

    <BuildMask step={step} at={0} duration={1.25}>
      <h1 className="display">缺工不缺效率</h1>
    </BuildMask>

    <Build step={step} at={1} distance={20}>
      <p
        style={{
          marginTop: 46,
          fontSize: 52,
          fontWeight: 500,
          letterSpacing: '-0.012em',
          color: 'var(--ink-1)',
        }}
      >
        讓 AI 接手重複，讓人專注判斷
      </p>
    </Build>

    <div style={{ position: 'absolute', bottom: 108 }}>
      <Build step={step} at={2} distance={12}>
        <TeamLine />
      </Build>
    </div>
  </CenterSlide>
);
