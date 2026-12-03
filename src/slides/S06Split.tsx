import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';
import { Illustration } from '../components/Illustration';

const SIDES = [
  {
    pct: '80%',
    at: 1,
    title: '系統自動完成',
    lines: ['單據結構化擷取', '條款與除外責任比對', '收費標準金額試算'],
    accent: true,
  },
  {
    pct: '20%',
    at: 2,
    title: '交回人類拍板',
    lines: ['觸及風險金額門檻', '證據不足或缺件', '需要裁量的例外判斷'],
    accent: false,
  },
];

export const S06Split: React.FC<SlideProps> = ({ step }) => (
  <>
    <div style={{ position: 'absolute', right: 150, top: 104, zIndex: 2 }}>
      <Illustration name="handoff" show={step >= 0} width={250} tint="clay" delay={0.4} />
    </div>

  <TitledSlide
    step={step}
    headline="前 80% 交給 AI，最後 20% 留給人"
    gap={96}
    footer={
      <Build step={step} at={3} distance={14}>
        <p
          style={{
            fontSize: 46,
            fontWeight: 600,
            color: 'var(--accent)',
            letterSpacing: '-0.01em',
          }}
        >
          人不是被取代，是被從文書作業裡撈出來
        </p>
      </Build>
    }
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 120 }}>
      {SIDES.map((side) => (
        <Build key={side.pct} step={step} at={side.at} distance={24}>
          <div>
            <div
              className="stat-sm"
              style={{ color: side.accent ? 'var(--accent)' : 'var(--ink-1)' }}
            >
              {side.pct}
            </div>
            <div
              style={{
                marginTop: 20,
                fontSize: 44,
                fontWeight: 600,
                letterSpacing: '-0.01em',
              }}
            >
              {side.title}
            </div>
            <div style={{ marginTop: 34, borderTop: '1px solid var(--hair)' }}>
              {side.lines.map((line, i) => (
                <div
                  key={line}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    gap: 24,
                    padding: '20px 0',
                    borderBottom: '1px solid var(--hair-soft)',
                  }}
                >
                  <span
                    className="mono"
                    style={{
                      flexShrink: 0,
                      fontSize: 26,
                      color: side.accent ? 'var(--accent)' : 'var(--ink-3)',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span style={{ fontSize: 32, color: 'var(--ink-2)' }}>{line}</span>
                </div>
              ))}
            </div>
          </div>
        </Build>
      ))}
    </div>
  </TitledSlide>
  </>
);
