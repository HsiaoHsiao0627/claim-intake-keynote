import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';

const MODULES = [
  { name: '產險理賠', items: ['車體險／第三人', '醫療險／旅平險', '住宅火災保險'] },
  { name: '銀行與金融', items: ['企業授信徵審', '洗錢防制（AML）', '異常交易稽核'] },
  { name: '校園行政', items: ['獎助學金初審', '急難救助憑證審核', '緩解校務人力缺口'] },
];

export const S16Expansion: React.FC<SlideProps> = ({ step }) => (
  <TitledSlide
    step={step}
    headline="同一套治理架構，複製到下一個產業"
    lede="代理人分工與稽核流程可直接沿用；條款、規則與歷史資料需要重新建置與微調。"
    gap={72}
    footer={
      <Build step={step} at={2} distance={18}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 40,
            paddingTop: 34,
            borderTop: '1px solid var(--hair)',
          }}
        >
          <div>
            <div className="footnote" style={{ letterSpacing: '0.08em' }}>
              固定不動的底座
            </div>
            <div
              style={{
                marginTop: 10,
                fontSize: 44,
                fontWeight: 600,
                letterSpacing: '-0.01em',
              }}
            >
              白盒稽核通用引擎
            </div>
          </div>
          <div style={{ display: 'flex', gap: 14 }}>
            {['多模態解析', '三路 Hybrid RAG', '三代理人治理'].map((tag) => (
              <span key={tag} className="pill" style={{ fontSize: 26 }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Build>
    }
  >
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 36, alignItems: 'stretch' }}>
      {MODULES.map((mod, i) => (
        <Build key={mod.name} step={step} at={1} delay={i * 0.11} distance={22}>
          <div
            className="card"
            style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
          >
            <div className="mono footnote" style={{ fontSize: 24, letterSpacing: '0.1em' }}>
              {String(i + 1).padStart(2, '0')}
            </div>
            <div
              style={{
                marginTop: 18,
                fontSize: 42,
                fontWeight: 600,
                letterSpacing: '-0.012em',
              }}
            >
              {mod.name}
            </div>
            <div style={{ marginTop: 28, flex: 1 }}>
              {mod.items.map((item) => (
                <div
                  key={item}
                  style={{
                    padding: '15px 0',
                    fontSize: 27,
                    color: 'var(--ink-2)',
                    borderTop: '1px solid var(--hair-soft)',
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Build>
      ))}
    </div>
  </TitledSlide>
);
