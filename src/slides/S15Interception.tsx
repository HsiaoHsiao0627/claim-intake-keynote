import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S15Interception: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={100}
    title="資格判定與缺件攔截"
    detail="636 筆驗證案件的受理資格全數判對，26 筆缺件全數攔截"
    footnote="道路救援 339 筆 + 汽車第三人責任險 297 筆，規則代理人零漏放"
  />
);
