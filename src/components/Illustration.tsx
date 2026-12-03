import React from 'react';
import { Blob, DrawOn } from './DrawOn';

/**
 * Five hand-drawn line drawings, one per emotional turn in the deck.
 *
 * House rules: one ink colour, 2.5px stroke, round caps, lines that do not
 * quite close or meet — the wobble is the point. Behind each one, a single
 * organic colour shape, nudged out of alignment. No gradients, no shadows,
 * no third colour.
 */

type Tint = 'clay' | 'sage' | 'mauve';

const TINTS: Record<Tint, string> = {
  clay: 'rgba(217, 119, 87, 0.22)',
  sage: 'rgba(188, 209, 202, 0.55)',
  mauve: 'rgba(196, 102, 134, 0.18)',
};

interface Drawing {
  viewBox: string;
  blob: string;
  dx: number;
  dy: number;
  strokes: string[];
}

const BLOB_A =
  'M 62 18 C 104 4, 162 16, 178 56 C 194 96, 170 146, 128 162 C 86 178, 36 160, 22 120 C 8 80, 22 32, 62 18 Z';
const BLOB_B =
  'M 50 30 C 92 10, 156 24, 174 64 C 190 100, 164 150, 120 164 C 74 178, 28 152, 20 110 C 13 72, 20 44, 50 30 Z';

export const DRAWINGS: Record<string, Drawing> = {
  /* A hand holding up a claim form — "a case comes in". */
  handDoc: {
    viewBox: '0 0 200 190',
    blob: BLOB_A,
    dx: 14,
    dy: -6,
    strokes: [
      // the sheet, corners deliberately not square
      'M 78 22 C 108 26, 138 30, 167 35 C 163 66, 158 97, 153 127 C 124 123, 94 118, 65 114 C 70 83, 74 53, 78 22',
      // ruled lines
      'M 92 52 C 111 55, 130 58, 149 60',
      'M 89 72 C 106 75, 124 77, 141 80',
      'M 86 92 C 99 94, 112 96, 125 97',
      // palm
      'M 56 182 C 51 162, 53 144, 62 133 C 69 124, 80 122, 88 127 C 96 132, 99 141, 98 151',
      // thumb
      'M 62 136 C 53 131, 45 136, 45 145 C 46 153, 52 157, 60 156',
      // finger creases
      'M 71 129 C 72 139, 73 148, 73 157',
      'M 84 128 C 85 138, 86 147, 86 156',
    ],
  },

  /* An empty bubble with nothing in it but a question. */
  question: {
    viewBox: '0 0 200 190',
    blob: BLOB_B,
    dx: -10,
    dy: 10,
    strokes: [
      'M 34 44 C 34 31, 44 24, 58 24 C 92 23, 128 24, 160 26 C 173 27, 180 35, 179 47 C 178 73, 176 99, 174 123 C 173 134, 165 140, 153 140 C 128 140, 103 139, 80 138',
      // tail, drawn as one scoop
      'M 80 138 C 72 149, 62 158, 49 165 C 56 155, 59 147, 58 138 C 50 138, 42 137, 36 136 C 30 135, 33 118, 34 44',
      // the question mark
      'M 86 58 C 88 47, 98 41, 110 43 C 122 45, 128 55, 124 65 C 120 75, 109 77, 107 87 C 106 92, 106 96, 107 100',
      'M 105 115 C 109 114, 112 116, 112 119',
    ],
  },

  /* A sealed box beside an opened one you can see inside. */
  boxes: {
    viewBox: '0 0 220 180',
    blob: BLOB_A,
    dx: 96,
    dy: 4,
    strokes: [
      // sealed box
      'M 16 62 C 36 56, 56 51, 77 46 C 90 52, 103 58, 115 64 C 95 70, 75 75, 55 81 C 42 75, 29 69, 16 62',
      'M 16 62 C 16 88, 17 114, 17 139 C 29 146, 42 152, 55 158 C 55 132, 55 107, 55 81',
      'M 115 64 C 114 90, 113 115, 112 140 C 93 147, 74 152, 55 158',
      // tape across the lid
      'M 48 50 C 61 56, 74 63, 86 69',
      // open box
      'M 122 74 C 142 68, 162 63, 183 58 C 196 64, 209 70, 221 76',
      'M 122 74 C 122 100, 123 125, 123 150 C 135 157, 148 163, 161 169 C 161 143, 161 118, 161 92 C 148 86, 135 80, 122 74',
      'M 221 76 C 220 101, 219 126, 218 151 C 199 158, 180 163, 161 169',
      // compartments inside
      'M 161 92 C 180 87, 199 82, 218 77',
      'M 140 104 C 140 126, 140 148, 140 160',
      'M 161 118 C 180 113, 198 108, 217 104',
      'M 161 143 C 179 138, 197 133, 216 128',
    ],
  },

  /* The repetitive part lifting off the pile. */
  handoff: {
    viewBox: '0 0 220 170',
    blob: BLOB_B,
    dx: 18,
    dy: -4,
    strokes: [
      // the pile left behind
      'M 36 126 C 72 122, 108 119, 144 116 C 146 125, 148 134, 150 143 C 114 146, 78 150, 42 154 C 40 145, 38 135, 36 126',
      'M 40 114 C 75 110, 110 107, 145 104',
      'M 43 103 C 77 99, 111 96, 145 93',
      // the sheet on its way out
      'M 100 30 C 131 25, 162 20, 193 16 C 196 39, 199 62, 203 84 C 172 89, 141 94, 110 100 C 107 77, 103 53, 100 30',
      'M 118 50 C 139 47, 160 43, 181 40',
      'M 121 66 C 140 63, 159 60, 178 57',
      'M 124 82 C 139 80, 154 77, 169 75',
      // the arc it travels
      'M 84 116 C 82 90, 86 64, 98 42',
    ],
  },

  /* A hand resting on the beam of a balance — the person still decides. */
  balance: {
    viewBox: '0 0 220 180',
    blob: BLOB_A,
    dx: 10,
    dy: 8,
    strokes: [
      // post and base
      'M 110 48 C 110 82, 110 116, 110 148',
      'M 78 156 C 92 150, 108 148, 124 149 C 134 150, 142 152, 148 156',
      // beam, slightly off level
      'M 38 56 C 62 51, 86 48, 110 48 C 134 48, 158 52, 182 58',
      // strings
      'M 40 57 C 42 68, 44 79, 46 88',
      'M 181 59 C 179 70, 177 81, 175 90',
      // pans
      'M 22 88 C 32 96, 44 101, 58 101 C 66 101, 72 99, 76 95',
      'M 22 88 C 40 85, 58 85, 76 88',
      'M 150 90 C 160 99, 173 104, 187 104 C 195 104, 201 102, 205 98',
      'M 150 90 C 168 87, 187 87, 205 90',
      // an open hand laid gently on the beam: palm, then four fingers
      'M 92 46 C 92 34, 99 27, 108 27 C 118 27, 125 34, 125 46 C 125 50, 122 52, 118 52 C 105 52, 95 51, 92 46',
      'M 96 33 C 94 26, 94 20, 96 15',
      'M 104 29 C 103 21, 103 15, 105 11',
      'M 113 29 C 113 21, 114 15, 116 12',
      'M 121 34 C 122 27, 124 22, 127 19',
    ],
  },
};

interface IllustrationProps {
  name: keyof typeof DRAWINGS;
  show: boolean;
  width: number;
  tint?: Tint;
  /** Seconds before the colour shape appears. */
  delay?: number;
  style?: React.CSSProperties;
}

export const Illustration: React.FC<IllustrationProps> = ({
  name,
  show,
  width,
  tint = 'clay',
  delay = 0,
  style,
}) => {
  const art = DRAWINGS[name];
  const [, , vw, vh] = art.viewBox.split(' ').map(Number);
  return (
    <svg
      viewBox={art.viewBox}
      width={width}
      height={Math.round((width * vh) / vw)}
      style={{ display: 'block', overflow: 'visible', ...style }}
      aria-hidden="true"
    >
      <Blob d={art.blob} fill={TINTS[tint]} show={show} dx={art.dx} dy={art.dy} delay={delay} />
      {art.strokes.map((d, i) => (
        <DrawOn key={d} d={d} show={show} delay={delay + 0.5 + i * 0.12} duration={1.4} />
      ))}
    </svg>
  );
};
