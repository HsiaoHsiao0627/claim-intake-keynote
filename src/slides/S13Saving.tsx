import React from 'react';
import { KpiSlide } from '../components/KpiSlide';
import type { SlideProps } from '../components/Layout';

export const S13Saving: React.FC<SlideProps> = ({ step }) => (
  <KpiSlide
    step={step}
    value={70}
    title="道路救援險人力成本節省"
    detail="三位代理人全流程每件 40 秒，人工初審需 10–15 分鐘"
    footnote="驗證 339 筆；資料底座 2,080 筆真實去識別化理賠資料 + 969 份近十年民事判決書"
  />
);
