// src/app/not-found.tsx
import Link from 'next/link';

export default function NotFound() {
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
        Error 404
      </span>

      <h1
        style={{
          fontSize: 'clamp(2.5rem, 6vw, 4rem)',
          fontWeight: 900,
          lineHeight: 1.1,
          marginBottom: '1rem',
        }}
      >
        Page not found
      </h1>

      <p
        style={{
          maxWidth: '460px',
          opacity: 0.8,
          lineHeight: 1.6,
          marginBottom: '2rem',
        }}
      >
        The page you&apos;re looking for doesn&apos;t exist, was moved, or the
        URL might have a typo.
      </p>

      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link
          href="/"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            fontWeight: 700,
            background: '#ff85e5',
            color: '#0a0a0a',
            border: '2px solid #0a0a0a',
            borderBottom: '4px solid #0a0a0a',
          }}
        >
          Back to Home
        </Link>

        <Link
          href="/projects"
          style={{
            padding: '0.75rem 1.5rem',
            borderRadius: '12px',
            fontWeight: 700,
            background: 'transparent',
            color: 'inherit',
            border: '2px solid currentColor',
          }}
        >
          Explore Projects
        </Link>
      </div>
    </div>
  );
}