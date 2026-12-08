import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';

/** Q&A backup. Not part of the 8-minute run. */
const LINES = [
  {
    at: 1,
    figure: '70%',
    label: '道路救援險人力成本節省',
    formula: '每件 40 秒完成三位代理人全流程，人工初審需 10–15 分鐘',
    note: '驗證 339 筆實測；初審後理賠人員僅需覆核。',
  },
  {
    at: 2,
    figure: '47,500 小時',
    label: '每年釋放的重複初審工時',
    formula: '15 萬件 ×（人工平均 20 分 − AI 1 分）÷ 60 = 47,500',
    note: '人工平均 20 分為標準件與複雜件的加權值。',
  },
  {
    at: 3,
    figure: '25.0 名',
    label: '等效全職審核人力',
    formula: '47,500 ÷ 1,900 工時／人年 = 25.0',
    note: '1,900 工時／人年為內勤年工時基準。',
  },
];

export const S20Economics: React.FC<SlideProps> = ({ step }) => (
  <TitledSlide
    step={step}
    headline="效益數字怎麼算出來的"
    lede="以下為模擬估算，計算基準逐項列出。"
    gap={56}
  >
    <div>
      {LINES.map((l, i) => (
        <Build key={l.figure} step={step} at={l.at} distance={18}>
          <div
            style={{
              display: 'flex',
              gap: 48,
              alignItems: 'baseline',
              padding: '28px 0',
              borderTop: '1px solid var(--hair)',
              borderBottom: i === LINES.length - 1 ? '1px solid var(--hair)' : 'none',
            }}
          >
            <span
              className="tabular"
              style={{
                width: 300,
                flexShrink: 0,
                fontSize: 48,
                fontWeight: 600,
                color: 'var(--accent)',
              }}
            >
              {l.figure}
            </span>
            <div>
              <div style={{ fontSize: 32, fontWeight: 600 }}>{l.label}</div>
              <div style={{ marginTop: 8, fontSize: 27, color: 'var(--ink-2)' }}>{l.formula}</div>
              <div style={{ marginTop: 6, fontSize: 24, color: 'var(--ink-3)' }}>{l.note}</div>
            </div>
          </div>
        </Build>
      ))}
    </div>
  </TitledSlide>
);
