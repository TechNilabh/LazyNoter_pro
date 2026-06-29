'use client';

import React from 'react';
import { DataOrbCanvas } from '../components/DataOrbCanvas';

export const HeroMascotView: React.FC = () => {
  return (
    <div className="w-full flex justify-center items-center">
      <DataOrbCanvas />
    </div>
  );
};
