import React from 'react';
import { DemoSlide } from '../components/DemoSlide';
import type { SlideProps } from '../components/Layout';

export const S11DemoB: React.FC<SlideProps> = ({ step }) => (
  <DemoSlide
    step={step}
    caseLabel="案例 02 ／ 第三人責任險"
    headline={
      <>
        重大傷害，
        <br />
        交給人決定
      </>
    }
    summary="失能 7 級・請求勞動力減損"
    steps={[
      { agent: '規則代理人', text: '鑑定書認定責任成立，引用編號可回查', seconds: '97.3s' },
      { agent: '理賠代理人', text: '依 7 份民事判決試算，NT$ 2,164,000', seconds: '29.1s' },
      {
        agent: '法官代理人',
        text: '失能屬重大傷害、達保額 72%、先例不足，不建議放行',
        seconds: '4.2s',
        flagged: true,
      },
    ]}
    verdict="轉人工複核"
    verdictNote="全程 2 分 23 秒；試算、條款與判例已備妥"
    loop={{ start: 44.5, end: 68.5 }}
  />
);
