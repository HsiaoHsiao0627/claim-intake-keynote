import React, { useCallback, useEffect, useRef } from 'react';
import { Build } from './MotionPrimitives';
import { STATIC_MODE } from '../utils';

/**
 * Real system screens, not mockups.
 *
 * The product demo (public/demo/tpl_motion_demo.html) is embedded live.
 * Case pages play their own segment on a loop for as long as the slide is
 * up; other pages freeze a single frame. Both drive the demo through its
 * own scrub control, which is same-origin and therefore reachable.
 */

const DEMO_W = 1440;
const DEMO_H = 1080;

/** Respects the Vite base path, so the embed survives GitHub Pages. */
const DEMO_URL = `${import.meta.env.BASE_URL}demo/tpl_motion_demo.html`;

const frameHeight = (width: number) => Math.round((width * DEMO_H) / DEMO_W);

const Chrome: React.FC = () => (
  <div className="browser__chrome">
    <i />
    <i />
    <i />
    <span className="browser__url">claim-intake-v2 ／ staff.html#tpl</span>
  </div>
);

/**
 * The demo exposes window.__demo = { seek, play, pause, get t }.
 * Same origin, so we drive it through that rather than faking UI events.
 */
interface DemoApi {
  seek: (t: number) => void;
  play: () => void;
  pause: () => void;
  readonly t: number;
}

function getApi(ref: React.RefObject<HTMLIFrameElement | null>): DemoApi | null {
  const win = ref.current?.contentWindow as (Window & { __demo?: DemoApi }) | null | undefined;
  return win?.__demo ?? null;
}

function useSeek(ref: React.RefObject<HTMLIFrameElement | null>) {
  return useCallback(
    (time: number, mode: 'play' | 'pause' = 'pause') => {
      const api = getApi(ref);
      if (!api) return false;
      api.seek(time);
      if (mode === 'play') api.play();
      else api.pause();
      return true;
    },
    [ref]
  );
}

/* ------------------------------------------------------------------ *
 * DemoStill — one frozen frame.
 * ------------------------------------------------------------------ */

export const DemoStill: React.FC<{ at: number; width: number; caption?: string }> = ({
  at,
  width,
  caption,
}) => {
  const ref = useRef<HTMLIFrameElement>(null);
  const seek = useSeek(ref);

  useEffect(() => {
    seek(at, 'pause');
    let tries = 0;
    const id = window.setInterval(() => {
      seek(at, 'pause');
      if (++tries >= 16) window.clearInterval(id);
    }, 140);
    return () => window.clearInterval(id);
  }, [at, seek]);

  return (
    <div style={{ width }}>
      <div className="browser" style={{ width }}>
        <Chrome />
        <iframe
          ref={ref}
          className="browser__frame"
          title="系統實際畫面"
          src={`${DEMO_URL}?still&t=${at}`}
          width={width}
          height={frameHeight(width)}
          scrolling="no"
          onLoad={() => seek(at, 'pause')}
        />
      </div>
      {caption && (
        <div className="footnote" style={{ marginTop: 16, fontSize: 24 }}>
          {caption}
        </div>
      )}
    </div>
  );
};

/* ------------------------------------------------------------------ *
 * DemoLoop — plays one case segment over and over.
 * ------------------------------------------------------------------ */

const DemoLoop: React.FC<{ start: number; end: number; width: number }> = ({
  start,
  end,
  width,
}) => {
  const ref = useRef<HTMLIFrameElement>(null);
  const seek = useSeek(ref);

  useEffect(() => {
    if (STATIC_MODE) {
      // Frozen near the end of the segment, where the verdict is on screen.
      const freeze = end - 2;
      seek(freeze, 'pause');
      let tries = 0;
      const id = window.setInterval(() => {
        seek(freeze, 'pause');
        if (++tries >= 16) window.clearInterval(id);
      }, 140);
      return () => window.clearInterval(id);
    }

    let started = seek(start, 'play');
    const id = window.setInterval(() => {
      const api = getApi(ref);
      if (!api) return;
      if (!started) {
        started = seek(start, 'play');
        return;
      }
      if (api.t >= end || api.t < start - 1) seek(start, 'play');
    }, 200);
    return () => window.clearInterval(id);
  }, [start, end, seek]);

  const src = STATIC_MODE
    ? `${DEMO_URL}?still&t=${end - 2}`
    : `${DEMO_URL}?rec&t=${start}`;

  return (
    <div className="browser" style={{ width }}>
      <Chrome />
      <iframe
        ref={ref}
        className="browser__frame"
        title="系統實際畫面"
        src={src}
        width={width}
        height={frameHeight(width)}
        scrolling="no"
        onLoad={() => seek(STATIC_MODE ? end - 2 : start, STATIC_MODE ? 'pause' : 'play')}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ *
 * DemoSlide
 * ------------------------------------------------------------------ */

export interface DemoStep {
  agent: string;
  text: string;
  seconds?: string;
  flagged?: boolean;
}

interface DemoSlideProps {
  step: number;
  caseLabel: string;
  headline: React.ReactNode;
  summary: string;
  steps: DemoStep[];
  verdict: string;
  verdictNote: string;
  /** The demo segment for this case; it loops while the slide is up. */
  loop: { start: number; end: number };
  frameWidth?: number;
}

export const DemoSlide: React.FC<DemoSlideProps> = ({
  step,
  caseLabel,
  headline,
  summary,
  steps,
  verdict,
  verdictNote,
  loop,
  frameWidth = 940,
}) => (
  <div className="slide" style={{ padding: '96px 112px', flexDirection: 'row', gap: 52 }}>
    {/* Narrative column */}
    <div
      style={{
        width: 612,
        flexShrink: 0,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
      }}
    >
      <Build step={step} at={0} distance={12}>
        <div className="eyebrow" style={{ color: 'var(--accent)' }}>
          {caseLabel}
        </div>
      </Build>

      <Build
        step={step}
        at={0}
        delay={0.1}
        distance={0}
        duration={1.2}
        style={{ marginTop: 16 }}
      >
        <h2 className="headline" style={{ fontSize: 62 }}>
          {headline}
        </h2>
      </Build>

      <Build step={step} at={0} delay={0.3} distance={12}>
        <p className="caption" style={{ marginTop: 18, fontSize: 33 }}>
          {summary}
        </p>
      </Build>

      <div style={{ marginTop: 36 }}>
        {steps.map((s, i) => (
          <Build key={s.agent} step={step} at={i + 1} distance={16}>
            <div
              style={{
                padding: '20px 0',
                borderTop: '1px solid var(--hair)',
                borderBottom: i === steps.length - 1 ? '1px solid var(--hair)' : 'none',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 600,
                    color: s.flagged ? 'var(--accent)' : 'var(--ink-3)',
                  }}
                >
                  {s.agent}
                </span>
                {s.seconds && (
                  <span className="tabular" style={{ fontSize: 26, color: 'var(--ink-3)' }}>
                    {s.seconds}
                  </span>
                )}
              </div>
              <div style={{ marginTop: 7, fontSize: 32, lineHeight: 1.45, color: 'var(--ink-1)' }}>
                {s.text}
              </div>
            </div>
          </Build>
        ))}
      </div>

      <Build step={step} at={steps.length} delay={0.25} distance={14}>
        <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 18 }}>
          <span className="pill pill--accent" style={{ fontSize: 28 }}>
            <span className="dot" />
            {verdict}
          </span>
          <span className="footnote" style={{ fontSize: 26 }}>
            {verdictNote}
          </span>
        </div>
      </Build>
    </div>

    {/* Live product screen, looping this case */}
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
      <DemoLoop start={loop.start} end={loop.end} width={frameWidth} />
    </div>
  </div>
);
