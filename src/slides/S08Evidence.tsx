import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { TitledSlide, type SlideProps } from '../components/Layout';

/**
 * Split by line of business: the two products cite different kinds of
 * evidence, and showing them side by side is what makes the knowledge
 * base look swappable rather than hard-coded.
 */
const GROUPS = [
  {
    at: 1,
    name: '第三人責任險',
    items: [
      { code: '保單條款', label: '承保範圍與肇責比例認定' },
      { code: '鑑定書', label: '失能等級與勞動力減損' },
      { code: '判決 #969', label: '近五年同傷勢民事判例參照' },
    ],
  },
  {
    at: 2,
    name: '道路救援',
    items: [
      { code: '條款 §14-2', label: '承保範圍與里程、次數上限' },
      { code: '除外 §08-1', label: '不保事項零命中驗證' },
      { code: '收費標準', label: '拖吊與急修項目金額試算' },
    ],
  },
];

export const S08Evidence: React.FC<SlideProps> = ({ step }) => (
  <TitledSlide
    step={step}
    headline="每一句結論，都綁定唯一證據"
    lede="白盒的定義不是 AI 說了算，而是 AI 必須把出處攤開。"
    gap={72}
  >
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 96 }}>
      {GROUPS.map((group) => (
        <Build key={group.name} step={step} at={group.at} distance={20}>
          <div>
            <div
              style={{
                fontSize: 34,
                fontWeight: 600,
                color: 'var(--ink-1)',
                paddingBottom: 20,
              }}
            >
              {group.name}
            </div>

            {group.items.map((item, i) => (
              <div
                key={item.code}
                style={{
                  padding: '26px 0',
                  borderTop: '1px solid var(--hair)',
                  borderBottom: i === group.items.length - 1 ? '1px solid var(--hair)' : 'none',
                }}
              >
                <div
                  className="mono"
                  style={{ fontSize: 26, color: 'var(--accent)' }}
                >
                  [{item.code}]
                </div>
                <div style={{ marginTop: 8, fontSize: 36, fontWeight: 500 }}>{item.label}</div>
              </div>
            ))}
          </div>
        </Build>
      ))}
    </div>
  </TitledSlide>
);
