import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Grid,
  Maximize2,
  Minimize2,
  RotateCcw,
  StickyNote,
  X,
} from 'lucide-react';
import { SLIDES_META } from './data/slidesData';
import { CLAUDE_EASE } from './components/MotionPrimitives';
import type { SlideProps } from './components/Layout';
import { PRINT_MODE, STATIC_MODE } from './utils';
import { S01Cover } from './slides/S01Cover';
import { S02Births } from './slides/S02Births';
import { S03Caseload } from './slides/S03Caseload';
import { S04Question } from './slides/S04Question';
import { S05BlackBox } from './slides/S05BlackBox';
import { S06Split } from './slides/S06Split';
import { S07Architecture } from './slides/S07Architecture';
import { S08Evidence } from './slides/S08Evidence';
import { S09Routing } from './slides/S09Routing';
import { S10DemoA } from './slides/S10DemoA';
import { S11DemoB } from './slides/S11DemoB';
import { S12DemoC } from './slides/S12DemoC';
import { S13Saving } from './slides/S13Saving';
import { S14Accuracy } from './slides/S14Accuracy';
import { S15Interception } from './slides/S15Interception';
import { S16Expansion } from './slides/S16Expansion';
import { S17Business } from './slides/S17Business';
import { S18Close } from './slides/S18Close';
import { S19DataSplit } from './slides/S19DataSplit';
import { S20Economics } from './slides/S20Economics';

const SLIDE_COMPONENTS: React.FC<SlideProps>[] = [
  S01Cover,
  S02Births,
  S03Caseload,
  S04Question,
  S05BlackBox,
  S06Split,
  S07Architecture,
  S08Evidence,
  S09Routing,
  S10DemoA,
  S11DemoB,
  S12DemoC,
  S13Saving,
  S14Accuracy,
  S15Interception,
  S16Expansion,
  S17Business,
  S18Close,
  S19DataSplit,
  S20Economics,
];

const IDLE_MS = 2200;
/** Gap between build steps once a page lands. */
const BUILD_INTERVAL_MS = 800;

/**
 * Print layout: every slide stacked, one per physical page. Used by
 * `npm run pdf` and by anyone hitting ?print=1 and pressing Ctrl-P.
 */
/** The cover carries the funding logo and the close is a full stop. */
function chapterTagFor(meta: (typeof SLIDES_META)[number], index: number) {
  if (index === 0 || meta.title === '缺工不缺效率') return null;
  return `${String(meta.id).padStart(2, '0')} · ${meta.act.split('｜').pop()}`;
}

function PrintDeck() {
  useEffect(() => {
    document.documentElement.classList.add('print-mode');
    return () => document.documentElement.classList.remove('print-mode');
  }, []);

  return (
    <div className="print-root">
      {SLIDE_COMPONENTS.map((Slide, i) => {
        const meta = SLIDES_META[i];
        return (
          <div
            key={meta.id}
            className="print-page"
            style={{ ['--accent' as string]: meta.accent } as React.CSSProperties}
          >
            <div className="stage-wash" />
            {chapterTagFor(meta, i) && (
              <div className="chapter-tag">{chapterTagFor(meta, i)}</div>
            )}
            <Slide step={meta.builds - 1} />
          </div>
        );
      })}
    </div>
  );
}

export function App() {
  if (PRINT_MODE) return <PrintDeck />;

  const [index, setIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [showNotes, setShowNotes] = useState(false);
  const [showGrid, setShowGrid] = useState(false);
  const [idle, setIdle] = useState(true);
  const [pinnedHidden, setPinnedHidden] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const idleTimer = useRef<number | undefined>(undefined);

  const total = SLIDE_COMPONENTS.length;
  const meta = SLIDES_META[index];
  const ActiveSlide = SLIDE_COMPONENTS[index];

  /* Exact 1920x1080 stage scaling */
  useEffect(() => {
    const updateScale = () => {
      const scale = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
      document.documentElement.style.setProperty('--stage-scale', String(scale));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  /* One accent colour per slide, published as a CSS variable */
  useEffect(() => {
    document.documentElement.style.setProperty('--accent', meta.accent);
  }, [meta.accent]);

  useEffect(() => {
    const onChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    return () => document.removeEventListener('fullscreenchange', onChange);
  }, []);

  /* HUD and cursor fade out while presenting, come back on mouse move */
  useEffect(() => {
    const wake = () => {
      setIdle(false);
      window.clearTimeout(idleTimer.current);
      idleTimer.current = window.setTimeout(() => setIdle(true), IDLE_MS);
    };
    window.addEventListener('mousemove', wake);
    window.addEventListener('mousedown', wake);
    return () => {
      window.removeEventListener('mousemove', wake);
      window.removeEventListener('mousedown', wake);
      window.clearTimeout(idleTimer.current);
    };
  }, []);

  /* ---- Build-step navigation: space advances the build, then the slide ---- */

  const goNext = useCallback(() => {
    if (index < total - 1) setIndex(index + 1);
  }, [index, total]);

  const goPrev = useCallback(() => {
    if (index > 0) setIndex(index - 1);
  }, [index]);

  const jumpTo = useCallback((i: number) => {
    setIndex(i);
  }, []);

  /*
   * The build steps play themselves out as soon as the page arrives. The
   * presenter advances pages, not paragraphs, so the arrow key never has
   * to be pressed in time with a sentence.
   */
  useEffect(() => {
    if (STATIC_MODE) return;
    setStep(0);
    const timers = Array.from({ length: meta.builds - 1 }, (_, i) =>
      window.setTimeout(() => setStep(i + 1), (i + 1) * BUILD_INTERVAL_MS)
    );
    return () => timers.forEach(window.clearTimeout);
  }, [index, replayKey, meta.builds]);

  const replay = useCallback(() => {
    setReplayKey((k) => k + 1);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown' || e.key === 'Enter') {
        e.preventDefault();
        if (!showGrid) goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault();
        if (!showGrid) goPrev();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        jumpTo(Math.min(index + 1, total - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        jumpTo(Math.max(index - 1, 0));
      } else if (e.key.toLowerCase() === 'r') {
        replay();
      } else if (e.key.toLowerCase() === 'n') {
        setShowNotes((v) => !v);
      } else if (e.key.toLowerCase() === 'g') {
        setShowGrid((v) => !v);
      } else if (e.key.toLowerCase() === 'h') {
        setPinnedHidden((v) => !v);
      } else if (e.key.toLowerCase() === 'f') {
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        setShowGrid(false);
        setShowNotes(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev, jumpTo, replay, toggleFullscreen, showGrid, index, total]);

  const chapterTag = chapterTagFor(meta, index);

  const hudHidden = pinnedHidden || (idle && !showGrid && !showNotes);

  return (
    <div className={`deck-viewport ${hudHidden ? 'pointer-hidden' : ''}`}>
      <div className="deck-stage">
        <div className="stage-wash" />

        {chapterTag && <div className="chapter-tag">{chapterTag}</div>}

        {STATIC_MODE ? (
          <div style={{ width: '100%', height: '100%', position: 'relative' }}>
            <ActiveSlide step={meta.builds - 1} />
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={`${index}-${replayKey}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: CLAUDE_EASE }}
              style={{ width: '100%', height: '100%', position: 'relative' }}
            >
              <ActiveSlide step={step} />
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Presenter HUD — hidden by default while presenting */}
      <div className={`stage-hud ${hudHidden ? 'hud-hidden' : ''}`}>
        <button
          className="hud-btn"
          onClick={goPrev}
          disabled={index === 0}
          title="上一頁 (← / Backspace)"
          style={{ opacity: index === 0 ? 0.35 : 1 }}
        >
          <ChevronLeft size={16} />
        </button>

        <div className="hud-dots">
          {SLIDES_META.map((slide, i) => (
            <button
              key={slide.id}
              className={`hud-dot ${i === index ? 'active' : ''}`}
              onClick={() => jumpTo(i)}
              title={`第 ${slide.id} 頁：${slide.title}`}
            />
          ))}
        </div>

        <span className="hud-counter">
          {String(index + 1).padStart(2, '0')} / {total}
        </span>

        <button
          className="hud-btn"
          onClick={goNext}
          disabled={index === total - 1}
          title="下一頁 (→ / 空白鍵)"
          style={{ opacity: index === total - 1 ? 0.35 : 1 }}
        >
          <ChevronRight size={16} />
        </button>

        <div className="hud-divider" />

        {/* Build progress within the current slide */}
        <div className="hud-build" title={`段落 ${step + 1} / ${meta.builds}`}>
          {Array.from({ length: meta.builds }).map((_, i) => (
            <i key={i} className={i <= step ? 'on' : ''} />
          ))}
        </div>

        <div className="hud-divider" />

        {STATIC_MODE && (
          <>
            <span
              className="hud-btn active"
              style={{ cursor: 'default', pointerEvents: 'none' }}
              title="?static=1：動畫關閉，每頁顯示最終狀態"
            >
              靜態模式
            </span>
            <div className="hud-divider" />
          </>
        )}

        <button className="hud-btn" onClick={replay} title="重播本頁 (R)">
          <RotateCcw size={14} />
        </button>

        <button
          className={`hud-btn ${showNotes ? 'active' : ''}`}
          onClick={() => setShowNotes((v) => !v)}
          title="講稿 (N)"
        >
          <StickyNote size={14} />
        </button>

        <button
          className={`hud-btn ${showGrid ? 'active' : ''}`}
          onClick={() => setShowGrid((v) => !v)}
          title="總覽 (G)"
        >
          <Grid size={14} />
        </button>

        <button className="hud-btn" onClick={toggleFullscreen} title="全螢幕 (F)">
          {isFullscreen ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
      </div>

      {/* Presenter notes */}
      <AnimatePresence>
        {showNotes && (
          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 24 }}
            transition={{ duration: 0.25, ease: CLAUDE_EASE }}
            className="notes-drawer"
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 12, letterSpacing: '0.08em', color: 'var(--clay)' }}>
                {meta.act}
              </span>
              <button
                className="hud-btn"
                onClick={() => setShowNotes(false)}
                style={{ height: 28, padding: '0 8px' }}
              >
                <X size={15} />
              </button>
            </div>

            <div style={{ marginTop: 10, fontSize: 19, fontWeight: 600, color: 'var(--ink-1)' }}>
              P.{meta.id}　{meta.title}
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                color: 'var(--ink-2)',
              }}
            >
              {meta.timeRange}（{meta.durationLabel}）· 段落 {step + 1}/{meta.builds}
            </div>

            <div
              style={{
                marginTop: 18,
                paddingTop: 16,
                borderTop: '1px solid var(--hair)',
                fontSize: 15,
                lineHeight: 1.8,
                color: 'var(--ink-1)',
              }}
            >
              {meta.speakerNotes}
            </div>

            <div
              style={{
                marginTop: 18,
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--cream)',
                fontSize: 12,
                color: 'var(--ink-2)',
                lineHeight: 1.7,
              }}
            >
              空白鍵／→ 下一頁 · ←/Backspace 上一頁 · 進頁後動畫自動播完 · R 重播本頁 · N 講稿 · G 總覽 ·
              F 全螢幕 · H 固定隱藏控制列
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Overview grid */}
      <AnimatePresence>
        {showGrid && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overview-overlay"
          >
            <div style={{ maxWidth: 1480, margin: '0 auto' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 28,
                }}
              >
                <div>
                  <div style={{ fontSize: 13, letterSpacing: '0.1em', color: 'var(--ink-2)' }}>
                    18 PAGES · 8:00 ＋ 2 備用
                  </div>
                  <h2 style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>
                    理賠案件預測與防詐系統
                  </h2>
                </div>
                <button className="hud-btn" onClick={() => setShowGrid(false)}>
                  <X size={18} />
                  <span>關閉 (Esc)</span>
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: 16,
                }}
              >
                {SLIDES_META.map((slide, i) => {
                  const current = i === index;
                  return (
                    <button
                      key={slide.id}
                      onClick={() => {
                        jumpTo(i);
                        setShowGrid(false);
                      }}
                      className="overview-card"
                      style={{
                        borderColor: current ? slide.accent : 'var(--hair)',
                        background: current ? '#fff' : 'var(--ivory)',
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          fontFamily: 'var(--font-mono)',
                          fontSize: 12,
                          color: current ? slide.accent : '#5a5a60',
                        }}
                      >
                        <span>{String(slide.id).padStart(2, '0')}</span>
                        <span>{slide.timeRange}</span>
                      </div>
                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 600,
                          color: 'var(--ink-1)',
                          marginTop: 10,
                          lineHeight: 1.35,
                        }}
                      >
                        {slide.title}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 8 }}>
                        {slide.act}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
