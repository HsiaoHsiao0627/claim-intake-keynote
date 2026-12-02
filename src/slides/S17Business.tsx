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
    headline="高毛利合規 SaaS"
    lede="微調開源小模型壓低成本，地端部署打消金融與政府客戶的資安顧慮。"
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
            <div style={{ fontSize: 30, color: 'var(--ink-2)', letterSpacing: '0.04em' }}>
              以年案量 15 萬件的客戶估算
            </div>
            <div style={{ marginTop: 26, display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <CountUpNumber
                to={45500}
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
          </div>
        </Build>

        <Build step={step} at={3} distance={22}>
          <div style={{ marginTop: 56, paddingTop: 44, borderTop: '1px solid var(--hair)' }}>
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
          </div>
        </Build>
      </div>
    </div>
  </TitledSlide>
);
