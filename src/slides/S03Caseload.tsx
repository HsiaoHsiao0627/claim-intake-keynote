import React from 'react';
import { Build, CountUpNumber, Hairline } from '../components/MotionPrimitives';
import { CenterSlide, type SlideProps } from '../components/Layout';

/**
 * Two moves only: the headline figure with its label, then the two
 * supporting figures together. Splitting 1,600 and 6,200 apart made the
 * page feel like a list; together they land as one contrast.
 */
export const S03Caseload: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    <Build step={step} at={0} distance={16}>
      <p className="caption" style={{ marginBottom: 36 }}>
        2024 年汽車保險已付賠款次數
      </p>
    </Build>

    <Build step={step} at={0} delay={0.18} distance={28} duration={0.9}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
        <CountUpNumber
          to={155.6}
          decimals={1}
          run={step >= 0}
          delay={0.35}
          duration={1.8}
          className="stat accent"
        />
        <span style={{ fontSize: 114, fontWeight: 500, color: 'var(--accent)' }}>萬次</span>
      </div>
    </Build>

    <div style={{ width: 1000, marginTop: 76 }}>
      <Hairline step={step} at={1} />
    </div>

    <Build step={step} at={1} delay={0.22} distance={18}>
      <div
        style={{
          marginTop: 52,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          width: 1000,
        }}
      >
        <div>
          <div className="stat-sm">1,600</div>
          <div className="footnote" style={{ marginTop: 18, fontSize: 31 }}>
            全台產險理賠人員（全險種）
            <br />
            約占內勤人力 15%
          </div>
        </div>

        <div>
          <div className="stat-sm">3 小時</div>
          <div className="footnote" style={{ marginTop: 18, fontSize: 31 }}>
            一件第三人責任險
            <br />
            複雜案件的人工初審時間
          </div>
        </div>
      </div>
    </Build>

    <Build step={step} at={2} distance={14}>
      <p className="footnote" style={{ marginTop: 72, fontSize: 36, color: 'var(--ink-2)' }}>
        而且，錯判一件就是客訴與裁罰
      </p>
    </Build>
  </CenterSlide>
);
