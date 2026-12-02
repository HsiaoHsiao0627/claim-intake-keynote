import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S15Interception: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={100}
    title="資格判定與缺件攔截"
    detail="636 筆盲測的受理資格全數判對，26 筆缺件案例 100% 攔截，零漏放"
    footnote="零漏放需與轉人工率一併判讀；轉人工率仍在驗證中（見備用頁）"
  />
);
