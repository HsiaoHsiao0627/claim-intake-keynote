import React from 'react';
import { Build } from '../components/MotionPrimitives';
import { CenterSlide, type SlideProps } from '../components/Layout';
import { Illustration } from '../components/Illustration';

export const S04Question: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    <Illustration
      name="question"
      show={step >= 0}
      width={210}
      tint="mauve"
      delay={0.35}
      style={{ marginBottom: 52 }}
    />

    <Build step={step} at={0} distance={0} duration={1.4}>
      <h2 className="display">那，為什麼不直接接 ChatGPT？</h2>
    </Build>
  </CenterSlide>
);
