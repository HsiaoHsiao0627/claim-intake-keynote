import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S13Saving: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={70}
    title="人力成本節省（預估）"
    detail="以道路救援標準件估算。實際節省取決於自動放行率，該指標仍在驗證中"
    footnote="資料底座：2,080 筆某產險真實去識別化理賠資料 + 969 份近十年民事判決書"
  />
);
