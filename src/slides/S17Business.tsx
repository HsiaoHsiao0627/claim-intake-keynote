import React from 'react';
import { Build, CountUpNumber } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';

const LAYERS = [
  { marker: '01', name: '知識庫建置費', desc: '一次性導入，法規與條文清洗、專屬知識圖譜建立' },
  { marker: '02', name: '引擎年費訂閱', desc: '支援地端私有化部署，LoRA 小模型壓低推論成本' },
  { marker: '03', name: 'API 按量計費', desc: '隨案件量階梯級距，與客戶的真實效益直接掛鉤' },
];

export const S17Business: React.FC<SlideProps> = ({ step }) => (
  <TitledSlide
    step={step}
    headline="訂閱制商業模式，可雲端也可地端"
    lede="現況部署在 Google Cloud Run；地端私有化是金融與政府客戶的導入選項。"
    gap={64}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 120 }}>
      {/* Revenue layers */}
      <div>
        {LAYERS.map((layer, i) => (
          <Build key={layer.marker} step={step} at={1} delay={i * 0.12} distance={18}>
            <div
              style={{
                display: 'flex',
                gap: 28,
                padding: '26px 0',
                borderTop: '1px solid var(--hair)',
                borderBottom: i === LAYERS.length - 1 ? '1px solid var(--hair)' : 'none',
              }}
            >
              <span
                className="mono"
                style={{ flexShrink: 0, fontSize: 24, color: 'var(--ink-3)', paddingTop: 9 }}
              >
                {layer.marker}
              </span>
              <div>
                <div style={{ fontSize: 39, fontWeight: 600, letterSpacing: '-0.01em' }}>
                  {layer.name}
                </div>
                <div style={{ marginTop: 7, fontSize: 27, color: 'var(--ink-2)', lineHeight: 1.5 }}>
                  {layer.desc}
                </div>
              </div>
            </div>
          </Build>
        ))}
      </div>

      {/* Client ROI */}
      <div>
        <Build step={step} at={2} distance={22}>
          <div>
            <div style={{ fontSize: 30, color: 'var(--accent)', letterSpacing: '0.04em' }}>
              模擬估算・年案量 15 萬件
            </div>
            <div style={{ marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <CountUpNumber
                to={45000}
                run={step >= 2}
                delay={0.2}
                duration={1.6}
                className="stat-sm accent"
              />
              <span style={{ fontSize: 52, fontWeight: 500, color: 'var(--accent)' }}>小時</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 38, color: 'var(--ink-1)', fontWeight: 500 }}>
              每年釋放的重複初審工時
            </div>
            <div style={{ marginTop: 10, fontSize: 26, color: 'var(--ink-3)' }}>
              15 萬件 ×（人工平均 20 分 − AI 2 分）÷ 60
            </div>
          </div>
        </Build>

        <Build step={step} at={3} distance={22}>
          <div style={{ marginTop: 34, paddingTop: 30, borderTop: '1px solid var(--hair)' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <CountUpNumber
                to={23.7}
                decimals={1}
                run={step >= 3}
                delay={0.2}
                duration={1.4}
                className="stat-sm"
              />
              <span style={{ fontSize: 52, fontWeight: 500 }}>名</span>
            </div>
            <div style={{ marginTop: 16, fontSize: 38, color: 'var(--ink-1)', fontWeight: 500 }}>
              相當於不增員，就多出的全職審核戰力
            </div>
            <div style={{ marginTop: 10, fontSize: 26, color: 'var(--ink-3)' }}>
              45,000 ÷ 1,900 工時／人年
            </div>
          </div>
        </Build>
      </div>
    </div>
  </TitledSlide>
);
