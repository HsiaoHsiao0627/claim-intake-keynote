import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';
import { Illustration } from '../components/Illustration';

const COMPARE = [
  {
    label: '條款依據',
    black: '可能編造不存在的條款',
    white: '逐字引用條文原文與出處',
  },
  {
    label: '判準一致',
    black: '同一件事，兩次問兩種答案',
    white: '規則層同條件必得同結果，可重跑',
  },
  {
    label: '可稽核性',
    black: '說不出「為什麼是這個金額」',
    white: '每一步決策軌跡全程留存',
  },
];

const GRID = '220px 1fr 1fr';

export const S05BlackBox: React.FC<SlideProps> = ({ step }) => (
  <>
    <div style={{ position: 'absolute', right: 214, top: 118, zIndex: 2 }}>
      <Illustration name="boxes" show={step >= 0} width={290} tint="sage" delay={0.4} />
    </div>

  <TitledSlide
    step={step}
    headline={
      <>
        泛用模型給的是猜測，
        <br />
        理賠需要的是可稽核
      </>
    }
    gap={72}
  >
    <div>
      {/* Column heads */}
      <Build step={step} at={1} distance={14}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: GRID,
            gap: 56,
            paddingBottom: 22,
          }}
        >
          <span />
          <span className="footnote" style={{ letterSpacing: '0.08em' }}>
            泛用黑盒模型
          </span>
          <span
            className="footnote"
            style={{ letterSpacing: '0.08em', color: 'var(--accent)' }}
          >
            白盒稽核引擎
          </span>
        </div>
      </Build>

      {COMPARE.map((item, i) => (
        <Build key={item.label} step={step} at={i + 1} delay={i === 0 ? 0.12 : 0} distance={18}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: GRID,
              gap: 56,
              alignItems: 'center',
              padding: '36px 0',
              borderTop: '1px solid var(--hair)',
              borderBottom: i === COMPARE.length - 1 ? '1px solid var(--hair)' : 'none',
            }}
          >
            <span style={{ fontSize: 34, color: 'var(--ink-3)' }}>{item.label}</span>
            <span style={{ fontSize: 39, color: 'var(--ink-2)', lineHeight: 1.35 }}>
              {item.black}
            </span>
            <span
              style={{
                fontSize: 39,
                color: 'var(--ink-1)',
                fontWeight: 500,
                lineHeight: 1.35,
              }}
            >
              {item.white}
            </span>
          </div>
        </Build>
      ))}
    </div>
  </TitledSlide>
  </>
);
