'use client';

import { Suspense } from 'react';
import SequencesPageContent from '@/components/sequences/SequencesPage';

function SequencesFallback() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
      }}
      aria-label="Loading archived sequences"
    />
  );
}

export default function Home() {
  return (
    <Suspense fallback={<SequencesFallback />}>
      <SequencesPageContent />
    </Suspense>
  );
}
