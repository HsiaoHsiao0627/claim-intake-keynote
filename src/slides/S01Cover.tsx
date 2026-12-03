import React from 'react';
import { Build, BuildMask } from '../components/MotionPrimitives';
import { CenterSlide, TeamLine, type SlideProps } from '../components/Layout';
import { Illustration } from '../components/Illustration';

/** Height on the 1920x1080 stage; the asset is 1597x1300. */
const LOGO_H = 142;

export const S01Cover: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    {/* Funding acknowledgement, set like a letterhead so it never competes
        with the title. */}
    <div style={{ position: 'absolute', top: 84, left: 112 }}>
      <Build step={step} at={0} delay={0.15} distance={10} duration={1}>
        <img
          src={`${import.meta.env.BASE_URL}logo-sprout.png`}
          alt="教育部高等教育深耕計畫"
          height={LOGO_H}
          style={{ height: LOGO_H, width: 'auto', display: 'block' }}
        />
      </Build>
    </div>

    <Build step={step} at={0} distance={12} duration={0.9}>
      <p
        style={{
          marginBottom: 46,
          fontSize: 34,
          color: 'var(--ink-2)',
          letterSpacing: '0.01em',
        }}
      >
        東吳大學 2026 第四屆「AI時代：校園智慧創新」黑客松競賽
      </p>
    </Build>

    <BuildMask step={step} at={0} delay={0.12} duration={1.25}>
      <h1 className="display">理賠案件預測與防詐系統</h1>
    </BuildMask>

    <Build step={step} at={1} distance={18}>
      <p className="lede" style={{ marginTop: 38 }}>
        讓理賠人員 1 分鐘拿到有依據的核賠建議
      </p>
    </Build>

    <div style={{ position: 'absolute', right: 150, bottom: 150 }}>
      <Illustration name="handDoc" show={step >= 1} width={190} tint="clay" delay={0.3} />
    </div>

    <div style={{ position: 'absolute', bottom: 108 }}>
      <Build step={step} at={1} delay={0.32} distance={12}>
        <TeamLine />
      </Build>
    </div>
  </CenterSlide>
);
