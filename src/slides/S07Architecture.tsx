import React from 'react';
import { Build, BuildMask, Hairline } from '../components/MotionPrimitives';
import type { SlideProps } from '../components/Layout';

/**
 * The centrepiece. The whole architecture is drawn once and revealed
 * bottom-up in six moves, so the audience builds the mental model in the
 * same order the data actually flows.
 *
 * Everything here is sized to be read from the back of a hall: no label
 * smaller than 22px on the 1920x1080 stage.
 */

const LANE = 132;

const LaneLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="arch-label" style={{ width: LANE, paddingTop: 20, flexShrink: 0 }}>
    {children}
  </div>
);

const Node: React.FC<{
  title: string;
  /** The question this agent answers, called out in the accent colour. */
  question?: string;
  sub?: string;
  tone?: 'plain' | 'accent';
}> = ({ title, question, sub, tone = 'plain' }) => (
  <div
    className="arch-node"
    style={
      tone === 'accent'
        ? { borderColor: 'color-mix(in srgb, var(--clay) 42%, transparent)' }
        : undefined
    }
  >
    <div className="arch-node__title">
      {title}
      {question && (
        <>
          {'　'}
          <span style={{ color: 'var(--clay)' }}>{question}</span>
        </>
      )}
    </div>
    {sub && <div className="arch-node__sub">{sub}</div>}
  </div>
);

const Bus: React.FC<{ step: number; at: number }> = ({ step, at }) => (
  <div style={{ padding: '10px 0' }}>
    <Hairline step={step} at={at} color="var(--hair)" />
  </div>
);

const SOURCES = [
  { name: '道路救援', chips: ['理賠歷史 1,039 筆', '保單條款'] },
  {
    name: '汽車第三人責任險',
    chips: ['紙本掃描', '理賠歷史 1,041 筆', '保單條款', '近十年判決書 969 份'],
  },
];

export const S07Architecture: React.FC<SlideProps> = ({ step }) => (
  <div className="slide" style={{ padding: '80px 88px 72px' }}>
    <div className="slide__head" style={{ marginBottom: 30 }}>
      <BuildMask step={step} at={0} duration={1.05}>
        <h2 className="headline" style={{ fontSize: 66 }}>
          整套系統，從資料長上來
        </h2>
      </BuildMask>
    </div>

    <div style={{ flex: 1, display: 'flex', gap: 40, minHeight: 0 }}>
      {/* ---------------- Four layers, revealed bottom-up ---------------- */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column-reverse' }}>
        {/* 資料來源 */}
        <div style={{ display: 'flex' }}>
          <LaneLabel>資料來源</LaneLabel>
          <div style={{ flex: 1 }}>
            <Build step={step} at={1} distance={18}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 18 }}>
                {SOURCES.map((src) => (
                  <div key={src.name} className="arch-group" style={{ padding: '16px 18px' }}>
                    <div style={{ fontSize: 26, fontWeight: 600, marginBottom: 12 }}>
                      {src.name}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                      {src.chips.map((chip) => (
                        <span
                          key={chip}
                          style={{
                            padding: '8px 14px',
                            borderRadius: 9,
                            background: '#fff',
                            border: '1px solid var(--hair)',
                            fontSize: 24,
                            color: 'var(--ink-2)',
                            whiteSpace: 'nowrap',
                          }}
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Build>

            <Build step={step} at={2} distance={12}>
              <div
                style={{
                  marginTop: 14,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  fontSize: 21,
                  color: 'var(--ink-3)',
                }}
              >
                <span
                  style={{
                    padding: '7px 18px',
                    borderRadius: 999,
                    border: '1px solid color-mix(in srgb, var(--clay) 48%, transparent)',
                    background: 'color-mix(in srgb, var(--clay) 11%, transparent)',
                    color: 'var(--clay)',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  各 700 筆訓練
                </span>
                <span>其餘 339／341 筆不給模型看，留作驗證</span>
              </div>
            </Build>
          </div>
        </div>

        <div style={{ paddingLeft: LANE }}>
          <Bus step={step} at={3} />
        </div>

        {/* RAG */}
        <div style={{ display: 'flex', marginBottom: 16 }}>
          <LaneLabel>RAG</LaneLabel>
          <div style={{ flex: 1 }}>
            <Build step={step} at={3} delay={0.14} distance={18}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
                <Node title="BM25" sub="關鍵字・條款原文" />
                <Node title="Vector" sub="相似度・相似賠案" />
                <Node title="Graph" sub="關聯性・判例關聯" />
              </div>
            </Build>
          </div>
        </div>

        <div style={{ paddingLeft: LANE }}>
          <Bus step={step} at={4} />
        </div>

        {/* Agents */}
        <div style={{ display: 'flex', marginBottom: 16 }}>
          <LaneLabel>Agents</LaneLabel>
          <div style={{ flex: 1 }}>
            <Build step={step} at={4} delay={0.14} distance={18}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 18 }}>
                <Node title="規則代理人" question="能不能賠" sub="Ministral・QLoRA" tone="accent" />
                <Node title="理賠代理人" question="該賠多少" sub="Gemma LoRA・GBM 區間" tone="accent" />
                <Node title="法官代理人" question="合不合理" sub="Tukey IQR・17 項詐欺規則" tone="accent" />
              </div>
            </Build>
          </div>
        </div>

        <div style={{ paddingLeft: LANE }}>
          <Build step={step} at={5} distance={10}>
            <div
              style={{
                margin: '12px 0',
                padding: '10px 0',
                borderRadius: 10,
                background: 'var(--cream)',
                border: '1px solid var(--hair)',
                textAlign: 'center',
                fontSize: 24,
                color: 'var(--ink-2)',
              }}
            >
              介面 API
            </div>
          </Build>
        </div>

        {/* 前端 */}
        <div style={{ display: 'flex', marginBottom: 16 }}>
          <LaneLabel>前端</LaneLabel>
          <div style={{ flex: 1 }}>
            <Build step={step} at={5} delay={0.14} distance={18}>
              <div className="arch-group" style={{ padding: '14px 16px' }}>
                <div
                  style={{
                    fontSize: 24,
                    color: 'var(--ink-2)',
                    marginBottom: 10,
                    textAlign: 'center',
                  }}
                >
                  Google Cloud Run 雲端部署
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                  <Node title="理賠資料輸入" />
                  <Node title="結果展示" />
                  <Node title="溝通對話" />
                </div>
              </div>
            </Build>
          </div>
        </div>
      </div>

      {/* ---------------- The verification loop ---------------- */}
      <div
        style={{
          width: 400,
          flexShrink: 0,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 20,
        }}
      >
        <Build step={step} at={6} distance={20}>
          <div className="arch-side">
            <div style={{ fontSize: 24, fontWeight: 600, color: 'var(--clay)' }}>驗證</div>
            <div style={{ marginTop: 10, fontSize: 36, fontWeight: 600 }}>300 筆驗證資料</div>
            <div style={{ marginTop: 10, fontSize: 24, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              模型沒看過的案件，逐筆比對代理人輸出與實際核定結果
            </div>
          </div>
        </Build>

        <Build step={step} at={6} delay={0.18} distance={20}>
          <div className="arch-side">
            <div style={{ fontSize: 24, fontWeight: 600, color: 'var(--clay)' }}>微調</div>
            <div style={{ marginTop: 10, fontSize: 36, fontWeight: 600 }}>五輪 60 題</div>
            <div style={{ marginTop: 10, fontSize: 24, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              以 Gemini 3.5 確認檢索回來的知識有沒有被讀錯
            </div>
          </div>
        </Build>

        <Build step={step} at={6} delay={0.34} distance={14}>
          <div
            style={{
              fontSize: 24,
              color: 'var(--ink-3)',
              lineHeight: 1.5,
              borderLeft: '3px solid color-mix(in srgb, var(--clay) 48%, transparent)',
              paddingInlineStart: 16,
            }}
          >
            驗證結果回授到代理人與檢索權重，形成可重跑、可稽核的閉環。
          </div>
        </Build>
      </div>
    </div>
  </div>
);
