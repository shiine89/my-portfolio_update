'use client';

import React, { Suspense } from 'react';
import dynamic from 'next/dynamic';

// Dynamically import the 3D scene to prevent SSR errors and ensure
// the client-side React Three Fiber context is fully ready.
const Hero3DContent = dynamic(() => import('./Hero3DContent'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-transparent" />
});

export default function Hero3DScene() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Suspense fallback={<div className="absolute inset-0 bg-transparent" />}>
        <Hero3DContent />
      </Suspense>
    </div>
  );
}
