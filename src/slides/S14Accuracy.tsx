import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S14Accuracy: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={93.3}
    decimals={1}
    title="標準件算準率"
    detail="224 筆標準案中，209 筆賠付金額一毛不差；放寬到 5% 誤差內為 93.8%"
    footnote="盲測：模型未接觸過的去識別化案件，結果與原始核定金額逐筆比對（切分見備用頁）"
  />
);
