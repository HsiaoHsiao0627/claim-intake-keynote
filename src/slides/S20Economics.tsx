import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';

/** Q&A backup. Not part of the 8-minute run. */
const LINES = [
  {
    at: 1,
    figure: '70%',
    label: '人力成本節省（預估）',
    formula: '道路救援標準件：人工 10–15 分鐘 → 系統初審後僅需覆核',
    note: '為導入預估值，非量測值。實際值取決於自動放行率。',
  },
  {
    at: 2,
    figure: '45,000 小時',
    label: '每年釋放的重複初審工時',
    formula: '15 萬件 ×（人工平均 20 分 − AI 2 分）÷ 60 = 45,000',
    note: '人工平均 20 分為標準件與複雜件的加權假設值。',
  },
  {
    at: 3,
    figure: '23.7 名',
    label: '等效全職審核人力',
    formula: '45,000 ÷ 1,900 工時／人年 = 23.7',
    note: '1,900 工時／人年為一般內勤估算基準。',
  },
];

export const S20Economics: React.FC<SlideProps> = ({ step }) => (
  <TitledSlide
    step={step}
    headline="效益數字怎麼算出來的"
    lede="以下為模擬估算。關鍵變數是自動放行率，該指標仍在驗證中。"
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
