import React from 'react';
import { DemoSlide } from '../components/DemoSlide';
import type { SlideProps } from '../components/Layout';

export const S10DemoA: React.FC<SlideProps> = ({ step }) => (
  <DemoSlide
    step={step}
    caseLabel="案例 01 ／ 第三人責任險"
    headline={
      <>
        文件齊全，
        <br />
        建議放行
      </>
    }
    summary="骨折住院・本車肇責 70%"
    steps={[
      { agent: '規則代理人', text: '責任成立，文件齊全，承保範圍內', seconds: '92.0s' },
      { agent: '理賠代理人', text: '逐項試算，建議賠付 NT$ 236,400', seconds: '27.6s' },
      {
        agent: '法官代理人',
        text: '落在歷史合理區間，17 項詐欺規則 0 命中',
        seconds: '3.8s',
      },
    ]}
    verdict="建議放行"
    verdictNote="全程 2 分 14 秒，承辦人一鍵覆核結案"
    loop={{ start: 9, end: 43 }}
  />
);
