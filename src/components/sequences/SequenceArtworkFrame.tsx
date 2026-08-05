'use client';

import React, { useEffect, useRef, useState } from 'react';
import type { SequenceDefinition } from '@/data/sequences';

interface SequenceArtworkFrameProps {
  sequence: SequenceDefinition;
  className?: string;
}

export default function SequenceArtworkFrame({
  sequence,
  className = '',
}: SequenceArtworkFrameProps) {
  const driftIframeRef = useRef<HTMLIFrameElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loopVideoPlaying, setLoopVideoPlaying] = useState(true);

  useEffect(() => {
    setLoopVideoPlaying(true);
  }, [sequence.key]);

  const handleDriftAudioPlay = () => {
    const driftWindow = driftIframeRef.current?.contentWindow as
      | (Window & { playDriftAudio?: () => Promise<void> | void })
      | null;
    if (!driftWindow) return;
    try {
      const playResult = driftWindow.playDriftAudio
        ? driftWindow.playDriftAudio()
        : driftWindow.document.getElementById('audioPlay')?.click();
      if (playResult && typeof playResult.catch === 'function') {
        playResult.catch(() => {});
      }
    } catch {
      driftWindow.document.getElementById('audioPlay')?.click();
    }
  };

  return (
    <div className={`seq-artwork-frame ${className}`.trim()}>
      <div className="seq-artwork-viewport">
        {sequence.media.kind === 'iframe' ? (
          <iframe
            ref={sequence.key === 'drift' ? driftIframeRef : undefined}
            key={sequence.key}
            src={sequence.media.src}
            className="seq-artwork-media"
            allow="autoplay; fullscreen"
            sandbox={sequence.key === 'rgb' ? 'allow-scripts allow-same-origin' : undefined}
            title={`${sequence.title} artwork`}
          />
        ) : sequence.media.kind === 'image' ? (
          <div className="seq-artwork-image-stage">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={sequence.key}
              src={sequence.media.src}
              alt={`${sequence.title} artwork`}
              className="seq-artwork-image"
              draggable={false}
            />
          </div>
        ) : (
          <video
            key={sequence.key}
            ref={videoRef}
            autoPlay
            muted
            playsInline
            loop={sequence.media.loop === true}
            onEnded={sequence.media.loop ? undefined : () => setLoopVideoPlaying(false)}
            className="seq-artwork-media seq-artwork-video"
          >
            {sequence.media.sources.map((source) => (
              <source key={source.src} src={source.src} type={source.type} />
            ))}
          </video>
        )}

        {sequence.key === 'drift' && (
          <button
            type="button"
            onClick={handleDriftAudioPlay}
            aria-label="Play The Long Drift audio"
            className="seq-drift-play-hit"
          />
        )}

        {sequence.media.kind === 'video' && !sequence.media.loop && !loopVideoPlaying && (
          <button
            type="button"
            onClick={() => {
              const vid = videoRef.current;
              if (!vid) return;
              vid.currentTime = 0;
              void vid.play();
              setLoopVideoPlaying(true);
            }}
            className="seq-button seq-button--icon seq-replay-btn"
            title="Play again"
            aria-label="Play again"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
              <path d="M4 2.5L13 8L4 13.5V2.5Z" fill="currentColor" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
