'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import {
  ARCHIVE_SEQUENCES,
  SEQUENCES_PROJECT,
  formatEditionCount,
  isValidSequenceKey,
  type SequenceDefinition,
} from '@/data/sequences';
import SequenceArtworkFrame from '@/components/sequences/SequenceArtworkFrame';
import SequencesAboutModal from '@/components/sequences/SequencesAboutModal';
import '@/components/sequences/sequences.css';

function WebsiteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M21.9999 5.9246C21.2644 6.25051 20.4744 6.47071 19.6437 6.57025C20.4911 6.06289 21.1411 5.25782 21.4477 4.29948C20.6549 4.76984 19.7767 5.1116 18.8422 5.29481C18.0935 4.49855 17.0277 4 15.8474 4C13.5819 4 11.7445 5.8374 11.7445 8.10464C11.7445 8.42526 11.7815 8.73707 11.8502 9.03832C8.43877 8.86656 5.41666 7.23263 3.39252 4.75046C3.04019 5.35823 2.8376 6.06289 2.8376 6.81335C2.8376 8.23677 3.56252 9.4937 4.66267 10.2292C3.98972 10.2072 3.35729 10.0231 2.80413 9.71567V9.76852C2.80413 11.7565 4.21786 13.4151 6.09577 13.7921C5.75049 13.8855 5.38847 13.9348 5.015 13.9348C4.75075 13.9348 4.49267 13.9102 4.24252 13.8626C4.76485 15.4921 6.27987 16.6795 8.07587 16.7112C6.67095 17.8122 4.90137 18.4684 2.97942 18.4684C2.64823 18.4684 2.32144 18.449 1.99994 18.4112C3.8162 19.5765 5.97246 20.2547 8.28903 20.2547C15.8377 20.2547 19.9644 14.0026 19.9644 8.58029C19.9644 8.40412 19.9599 8.2262 19.952 8.05003C20.7536 7.47045 21.4494 6.74905 21.9982 5.92724L21.9999 5.9246Z" />
    </svg>
  );
}

function OpenSeaIcon() {
  return (
    <svg viewBox="50 50 270 240" fill="currentColor" aria-hidden>
      <path d="M252.072 212.292C245.826 220.662 232.686 234.558 225.378 234.558H191.412V212.274H218.466C222.336 212.274 226.026 210.708 228.69 207.954C242.586 193.554 250.614 176.418 250.614 158.04C250.614 126.684 227.178 98.964 191.394 82.26V67.284C191.394 60.84 186.174 55.62 179.73 55.62C173.286 55.62 168.066 60.84 168.066 67.284V73.494C158.04 70.56 147.42 68.328 136.332 67.05C154.692 86.994 165.906 113.67 165.906 142.92C165.906 169.146 156.942 193.23 141.876 212.31H168.066V234.63H129.726C124.542 234.63 120.33 230.436 120.33 225.234V215.478C120.33 213.768 118.944 212.364 117.216 212.364H66.672C65.682 212.364 64.836 213.174 64.836 214.164C64.8 254.088 96.39 284.058 134.172 284.058H240.822C266.382 284.058 277.812 251.298 292.788 230.454C298.602 222.39 312.552 215.91 316.782 214.11C317.556 213.786 318.006 213.066 318.006 212.22V199.26C318.006 197.946 316.71 196.956 315.432 197.316C315.432 197.316 253.782 211.482 253.062 211.68C252.342 211.896 252.072 212.31 252.072 212.31V212.292Z" />
      <path d="M146.16 142.83C146.16 122.724 139.266 104.22 127.746 89.586L69.732 189.972H132.138C141.012 176.436 146.178 160.236 146.178 142.848L146.16 142.83Z" />
    </svg>
  );
}

function DetailRow({ label, value }: { label: string; value: React.ReactNode }) {
  if (value === null || value === undefined || value === '') return null;
  return (
    <div className="sequences-detail-row">
      <span className="sequences-detail-label">{label}</span>
      <span className="sequences-detail-value">{value}</span>
    </div>
  );
}

function ResponsiveDisclosure({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const contentId = React.useId();

  useEffect(() => {
    const crampedViewport = window.matchMedia('(max-width: 900px), (max-height: 700px)');
    const syncToViewport = () => setIsOpen(!crampedViewport.matches);

    syncToViewport();
    crampedViewport.addEventListener('change', syncToViewport);
    return () => crampedViewport.removeEventListener('change', syncToViewport);
  }, []);

  return (
    <section className="sequences-disclosure">
      <button
        type="button"
        className="sequences-disclosure-toggle"
        aria-expanded={isOpen}
        aria-controls={contentId}
        onClick={() => setIsOpen((open) => !open)}
      >
        <span>{title}</span>
        <span className="sequences-disclosure-icon" aria-hidden>
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <div
        id={contentId}
        className={`sequences-disclosure-content${isOpen ? ' sequences-disclosure-content--open' : ''}`}
      >
        {children}
      </div>
    </section>
  );
}

function SocialLinks({ links }: { links: { website?: string; x?: string; opensea?: string } }) {
  const items = [
    { key: 'website', href: links.website, label: 'Website', icon: <WebsiteIcon /> },
    { key: 'x', href: links.x, label: 'X', icon: <XIcon /> },
    { key: 'opensea', href: links.opensea, label: 'OpenSea', icon: <OpenSeaIcon /> },
  ].filter((item) => Boolean(item.href));

  if (items.length === 0) return null;

  return (
    <div className="sequences-social-row">
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          className="seq-button seq-button--icon sequences-social-link"
          aria-label={item.label}
        >
          {item.icon}
        </a>
      ))}
    </div>
  );
}

function SequenceDetails({ sequence }: { sequence: SequenceDefinition }) {
  const mediumLabel = sequence.mediumLabel ?? 'Medium';
  const editionId = sequence.editionId;

  return (
    <div className="sequences-detail-section">
      <h3 className="sequences-detail-heading">Description</h3>
      {sequence.description && (
        <p className="sequences-detail-desc">{sequence.description}</p>
      )}
      <div className="sequences-divider" />
      <DetailRow label="Title" value={sequence.title} />
      <DetailRow label="Artist" value={sequence.artist} />
      <DetailRow label={mediumLabel} value={sequence.medium} />
      <DetailRow label="Storage" value={sequence.storage} />
      <DetailRow label="Standard" value={sequence.standard} />
      {editionId !== undefined && (
        <DetailRow label="Edition ID" value={String(editionId)} />
      )}
      <DetailRow label="Edition Count" value={formatEditionCount(sequence)} />
      {sequence.projectPageUrl && (
        <DetailRow
          label="Project Page"
          value={
            <a href={sequence.projectPageUrl} target="_blank" rel="noopener noreferrer">
              Link
            </a>
          }
        />
      )}
    </div>
  );
}

interface SequencesPageContentProps {
  initialSequenceKey?: string;
}

export default function SequencesPageContent({ initialSequenceKey }: SequencesPageContentProps) {
  const searchParams = useSearchParams();

  const urlKey = searchParams.get('sequence');
  const defaultKey = initialSequenceKey ?? ARCHIVE_SEQUENCES[0].key;

  const selectedKey = useMemo(() => {
    if (urlKey && isValidSequenceKey(urlKey)) return urlKey;
    return defaultKey;
  }, [urlKey, defaultKey]);

  const [activeKey, setActiveKey] = useState(selectedKey);
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  useEffect(() => {
    setActiveKey(selectedKey);
  }, [selectedKey]);

  const selectedSequence =
    ARCHIVE_SEQUENCES.find((s) => s.key === activeKey) ??
    ARCHIVE_SEQUENCES[0];

  useEffect(() => {
    document.documentElement.classList.add('sequences-route');
    document.body.classList.add('sequences-route');
    return () => {
      document.documentElement.classList.remove('sequences-route');
      document.body.classList.remove('sequences-route');
    };
  }, []);

  return (
    <div className="sequences-page">
      <SequencesAboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      <header className="sequences-header">
        <div className="sequences-header-side sequences-header-side--left">
          <span className="sequences-header-title">Learn</span>
        </div>
        <div className="sequences-header-center">
          <span className="sequences-header-title">Archived Sequences</span>
        </div>
        <div className="sequences-panel-actions sequences-header-side sequences-header-side--right">
          <button
            type="button"
            className="seq-button seq-button--text sequences-header-about"
            onClick={() => setIsAboutOpen(true)}
          >
            About
          </button>
          <Link
            href="https://thevessel.fun/home"
            className="seq-button seq-button--text sequences-header-back"
          >
            <span className="sequences-return-label sequences-return-label--full">
              Return To The Vessel
            </span>
            <span className="sequences-return-label sequences-return-label--short">
              Return
            </span>
          </Link>
        </div>
      </header>

      <div className="sequences-body">
        <aside className="sequences-panel">
          <div className="sequences-panel-scroll">
            <ResponsiveDisclosure title="Artist">
              <div className="sequences-project-block">
                <div className="sequences-project-header">
                  <Image
                    src={selectedSequence.pfpImage ?? SEQUENCES_PROJECT.pfpImage}
                    alt={`${selectedSequence.title} profile`}
                    width={72}
                    height={72}
                    className="sequences-project-pfp"
                  />
                  <div className="sequences-project-id">
                    <p className="sequences-project-artist">{selectedSequence.artist}</p>
                    <SocialLinks links={selectedSequence.artistLinks ?? SEQUENCES_PROJECT.links} />
                  </div>
                </div>
                <p className="sequences-project-desc">{selectedSequence.artistBio}</p>
              </div>
            </ResponsiveDisclosure>

            <div className="sequences-divider" />

            <ResponsiveDisclosure title="Artwork details">
              <SequenceDetails sequence={selectedSequence} />
            </ResponsiveDisclosure>

            <div className="sequences-divider" />

            <ResponsiveDisclosure title="Sequences">
              <div>
                <p className="sequences-nav-label">All Sequences</p>
                <nav className="sequences-nav-list" aria-label="Sequence navigation">
                  {ARCHIVE_SEQUENCES.map((seq) => {
                    const isSelected = seq.key === activeKey;
                    return (
                      <Link
                        key={seq.key}
                        href={`/?sequence=${seq.key}`}
                        replace
                        scroll={false}
                        className={`seq-button seq-button--tile sequences-nav-item${isSelected ? ' sequences-nav-item--selected' : ''}`}
                        aria-current={isSelected ? 'page' : undefined}
                        aria-label={seq.title}
                        onClick={() => setActiveKey(seq.key)}
                      >
                        {seq.sequenceNumber}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </ResponsiveDisclosure>
          </div>
        </aside>

        <main className="sequences-viewport">
          <div className="sequences-viewport-frame-wrap">
            <SequenceArtworkFrame sequence={selectedSequence} />
          </div>
        </main>
      </div>
    </div>
  );
}
