import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';

/** Q&A backup. Not part of the 8-minute run. */
const ROWS = [
  { name: '道路救援', total: '1,039', train: '700', holdout: '339' },
  { name: '汽車第三人責任險', total: '1,041', train: '700', holdout: '341' },
  { name: '合計', total: '2,080', train: '1,400', holdout: '680', strong: true },
];

const USES = [
  { n: '636 筆', what: '受理資格判定盲測 ── P15 的 100%' },
  { n: '224 筆', what: '可逐筆比對核定金額的標準案 ── P14 的 93.3%' },
  { n: '969 份', what: '近十年民事判決，全數納入知識庫，不參與訓練切分' },
];

const GRID = '1.6fr 1fr 1fr 1fr';

export const S19DataSplit: React.FC<SlideProps> = ({ step }) => (
  <TitledSlide
    step={step}
    headline="資料切分"
    lede="兩個險種各抽 700 筆訓練，其餘完全不給模型看。"
    gap={64}
  >
    <div>
      <Build step={step} at={1} distance={16}>
        <div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: GRID,
              gap: 32,
              paddingBottom: 18,
              fontSize: 26,
              color: 'var(--ink-3)',
            }}
          >
            <span>險種</span>
            <span>總筆數</span>
            <span>訓練</span>
            <span>驗證（未見）</span>
          </div>

          {ROWS.map((r) => (
            <div
              key={r.name}
              style={{
                display: 'grid',
                gridTemplateColumns: GRID,
                gap: 32,
                padding: '22px 0',
                borderTop: '1px solid var(--hair)',
                fontSize: 34,
                fontWeight: r.strong ? 600 : 400,
                color: r.strong ? 'var(--ink-1)' : 'var(--ink-2)',
              }}
            >
              <span style={{ color: 'var(--ink-1)' }}>{r.name}</span>
              <span className="tabular">{r.total}</span>
              <span className="tabular">{r.train}</span>
              <span className="tabular" style={{ color: r.strong ? 'var(--accent)' : undefined }}>
                {r.holdout}
              </span>
            </div>
          ))}
        </div>
      </Build>

      <Build step={step} at={2} distance={16}>
        <div style={{ marginTop: 48, borderTop: '1px solid var(--hair)', paddingTop: 30 }}>
          {USES.map((u) => (
            <div
              key={u.n}
              style={{ display: 'flex', gap: 28, padding: '12px 0', alignItems: 'baseline' }}
            >
              <span
                className="tabular"
                style={{
                  width: 160,
                  flexShrink: 0,
                  fontSize: 32,
                  fontWeight: 600,
                  color: 'var(--accent)',
                }}
              >
                {u.n}
              </span>
              <span style={{ fontSize: 28, color: 'var(--ink-2)' }}>{u.what}</span>
            </div>
          ))}
        </div>
      </Build>
    </div>
  </TitledSlide>
);
