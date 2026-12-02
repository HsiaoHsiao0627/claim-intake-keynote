import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S13Saving: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={70}
    title="人力成本節省"
    detail="標準件初審由 10–15 分鐘縮短至 23.3 秒，複雜件由 3 小時縮短至 56.1 秒"
    footnote="資料底座：2,080 筆某產險真實去識別化理賠資料 + 969 份法院民事判決書"
  />
);
