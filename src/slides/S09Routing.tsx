import React from 'react';
import { Build, BuildMask } from '../components/MotionPrimitives';
import { DemoStill } from '../components/DemoSlide';
import type { SlideProps } from '../components/Layout';

/**
 * The one page where more than one colour is allowed: the colours ARE
 * the content. Everything else on the page stays monochrome.
 *
 * The real screen on the right is the proof that the three verdicts are
 * not a diagram — every run writes the agents' reasoning out as JSON.
 */
const OUTCOMES = [
  {
    color: 'var(--green)',
    name: '建議放行',
    desc: '證據齊備、金額落在合理區間，承辦人一鍵覆核結案',
  },
  {
    color: 'var(--red)',
    name: '退回重算',
    desc: '第三人責任險試算有誤，退回理賠代理人重跑，最多 3 次',
  },
  {
    color: 'var(--amber)',
    name: '轉人工',
    desc: '觸及風險門檻、證據不足或缺件，交回專人判斷',
  },
];

export const S09Routing: React.FC<SlideProps> = ({ step }) => (
  <div className="slide" style={{ padding: '100px 112px 92px' }}>
    <div className="slide__head" style={{ marginBottom: 48 }}>
      <BuildMask step={step} at={0} duration={1.05}>
        <h2 className="headline" style={{ fontSize: 74 }}>
          AI 無權自行修改金額
        </h2>
      </BuildMask>
      <Build step={step} at={0} delay={0.2} distance={14}>
        <p className="lede" style={{ marginTop: 18 }}>
          系統只能輸出三種結果，而且三種都留下紀錄。
        </p>
      </Build>
    </div>

    <div style={{ flex: 1, display: 'flex', gap: 60, minHeight: 0 }}>
      {/* Verdicts */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {OUTCOMES.map((item, i) => (
          <Build key={item.name} step={step} at={i + 1} distance={20}>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: 28,
                padding: '26px 0',
                borderTop: '1px solid var(--hair)',
                borderBottom: i === OUTCOMES.length - 1 ? '1px solid var(--hair)' : 'none',
              }}
            >
              <span
                className="dot"
                style={{ color: item.color, width: 18, height: 18, alignSelf: 'center' }}
              />
              <span
                style={{
                  flexShrink: 0,
                  width: 240,
                  fontSize: 46,
                  fontWeight: 600,
                  color: item.color,
                  letterSpacing: '-0.01em',
                }}
              >
                {item.name}
              </span>
              <span style={{ fontSize: 30, color: 'var(--ink-2)', lineHeight: 1.45 }}>
                {item.desc}
              </span>
            </div>
          </Build>
        ))}

        <Build step={step} at={4} delay={0.1} distance={16}>
          <div
            style={{
              marginTop: 40,
              borderLeft: '3px solid color-mix(in srgb, var(--clay) 50%, transparent)',
              paddingInlineStart: 22,
            }}
          >
            <div style={{ fontSize: 34, fontWeight: 600, color: 'var(--accent)' }}>
              每一件都輸出 JSON 推論紀錄
            </div>
            <div style={{ marginTop: 10, fontSize: 28, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              三位代理人的判斷、引用的條款編號與金額算法逐步存檔，
              <br />
              稽核時可以完整回查模型的思考路徑。
            </div>
          </div>
        </Build>
      </div>

      {/* A real run: the three agents' written reasoning */}
      <Build
        step={step}
        at={0}
        delay={0.35}
        distance={22}
        style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}
      >
        <DemoStill at={30} width={760} caption="實際案例：三位代理人各自寫下的判斷與依據" />
      </Build>
    </div>
  </div>
);
