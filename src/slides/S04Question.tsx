import React from 'react';
import { BuildMask } from '../components/MotionPrimitives';
import { CenterSlide, type SlideProps } from '../components/Layout';

export const S04Question: React.FC<SlideProps> = ({ step }) => (
  <CenterSlide>
    <BuildMask step={step} at={0} duration={1.15}>
      <h2 className="display">那，為什麼不直接接 ChatGPT？</h2>
    </BuildMask>
  </CenterSlide>
);
