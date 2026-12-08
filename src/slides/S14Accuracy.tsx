import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S14Accuracy: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={93.3}
    decimals={1}
    title="收費標準案件金額完全算對"
    detail="道路救援險收費標準案件 224 筆，其中 209 筆與實際核定金額完全一致"
    footnote="一般作業 210 筆中 197 筆（93.8%）落在 5% 差距內；驗證資料模型未曾接觸"
  />
);
