import React from 'react';
import { DemoSlide } from '../components/DemoSlide';
import type { SlideProps } from '../components/Layout';

export const S12DemoC: React.FC<SlideProps> = ({ step }) => (
  <DemoSlide
    step={step}
    caseLabel="案例 03 ／ 第三人責任險"
    headline={
      <>
        不在承保範圍，
        <br />
        擋下來
      </>
    }
    summary="受傷的是本車駕駛人"
    steps={[
      {
        agent: '規則代理人',
        text: '第三人責任險不承保本車駕駛人，建議拒賠',
        seconds: '98.7s',
        flagged: true,
      },
      {
        agent: '法官代理人',
        text: '這類結論不能由系統自動拍板，已轉承辦人員',
        flagged: true,
      },
    ]}
    verdict="轉人工複核"
    verdictNote="全程 1 分 48 秒；建議賠付 NT$ 0"
    loop={{ start: 69.5, end: 90 }}
  />
);
