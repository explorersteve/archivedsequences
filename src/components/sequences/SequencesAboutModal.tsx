'use client';

import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { SEQUENCES_ABOUT } from '@/data/sequences';

interface SequencesAboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SequencesAboutModal({ isOpen, onClose }: SequencesAboutModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="sequences-about-overlay"
      role="presentation"
      onClick={onClose}
    >
      <div
        className="sequences-about-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sequences-about-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sequences-about-header">
          <h2 id="sequences-about-title" className="sequences-about-title">
            {SEQUENCES_ABOUT.title}
          </h2>
          <button
            type="button"
            className="seq-button seq-button--icon sequences-about-close"
            onClick={onClose}
            aria-label="Close about Sequences"
          >
            ×
          </button>
        </div>
        <div className="sequences-about-body">
          {SEQUENCES_ABOUT.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="sequences-about-paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  );
}
