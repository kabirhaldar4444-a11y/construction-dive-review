'use client';

import React from 'react';
import Link from 'next/link';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div style={{ padding: '48px 16px', maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#0B2245', marginBottom: 10 }}>
        Something went wrong
      </h1>
      <p style={{ color: '#64748B', marginBottom: 20 }}>
        {error.message || 'An unexpected rendering error occurred.'}
      </p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '10px 20px',
            borderRadius: 9999,
            background: '#0B2245',
            color: '#FFFFFF',
            fontWeight: 700,
          }}
        >
          Try again
        </button>
        <Link
          href="/"
          style={{
            padding: '10px 20px',
            borderRadius: 9999,
            border: '1px solid #CBD5E1',
            color: '#0B2245',
            fontWeight: 700,
          }}
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}

