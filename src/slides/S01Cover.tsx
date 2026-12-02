import React from 'react';
import { Build, BuildMask } from '../components/MotionPrimitives';
import { CenterSlide, TeamLine, type SlideProps } from '../components/Layout';

export const S01Cover: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    <BuildMask step={step} at={0} duration={1.25}>
      <h1 className="display">理賠案件預測與防詐系統</h1>
    </BuildMask>

    <Build step={step} at={1} distance={18}>
      <p className="lede" style={{ marginTop: 38 }}>
        讓理賠人員 1 分鐘拿到有依據的核賠建議
      </p>
    </Build>

    <div style={{ position: 'absolute', bottom: 108 }}>
      <Build step={step} at={1} delay={0.32} distance={12}>
        <TeamLine />
      </Build>
    </div>
  </CenterSlide>
);
