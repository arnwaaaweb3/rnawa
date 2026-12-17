// src/app/error.tsx
'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div
      style={{
        minHeight: '100dvh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        fontFamily: 'var(--font-lexend), sans-serif',
      }}
    >
      <span
        style={{
          fontSize: '0.75rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          padding: '6px 14px',
          borderRadius: '999px',
          background: '#ff85e5',
          color: '#0a0a0a',
          border: '2px solid #0a0a0a',
          marginBottom: '1.5rem',
        }}
      >
        Unexpected Error
      </span>

      <h1
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.25rem)',
          fontWeight: 900,
          lineHeight: 1.15,
          marginBottom: '1rem',
        }}
      >
        Something went wrong
      </h1>

      <p
        style={{
          maxWidth: '480px',
          opacity: 0.8,
          lineHeight: 1.6,
          marginBottom: '2rem',
        }}
      >
        An unexpected error occurred while loading this page. You can try
        reloading the section or return to the homepage.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={reset}
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            fontWeight: 700,
            fontFamily: 'var(--font-lexend), sans-serif',
            background: '#ff85e5',
            color: '#0a0a0a',
            border: '2px solid #0a0a0a',
            borderBottom: '4px solid #0a0a0a',
            cursor: 'pointer',
          }}
        >
          Try Again
        </button>

        <Link
          href="/"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            fontWeight: 700,
            background: 'transparent',
            color: 'inherit',
            border: '2px solid currentColor',
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}