import React from 'react';

export type IconName =
  | 'bookmark'
  | 'search'
  | 'pin'
  | 'globe'
  | 'calendar'
  | 'radio'
  | 'article'
  | 'menu'
  | 'close'
  | 'building'
  | 'layers'
  | 'check'
  | 'book'
  | 'arrow-right'
  | 'star'
  | 'shield'
  | 'users'
  | 'mail'
  | 'home'
  | 'award'
  | 'chevron-down'
  | 'sliders'
  | 'info'
  | 'bolt';

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
      aria-hidden="true"
      className="ic"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {name === 'bookmark' && (
        <path d="M6 4.5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v16l-6-4-6 4z" />
      )}
      {name === 'search' && (
        <>
          <circle cx="10.5" cy="10.5" r="6.8" />
          <path d="m16 16 5 5" />
        </>
      )}
      {name === 'pin' && (
        <>
          <path d="M19.5 10c0 5.1-7.5 11-7.5 11s-7.5-5.9-7.5-11a7.5 7.5 0 0 1 15 0z" />
          <circle cx="12" cy="10" r="2.3" />
        </>
      )}
      {name === 'globe' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18" />
        </>
      )}
      {name === 'calendar' && (
        <>
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M7.5 3v4M16.5 3v4M4 10h16" />
        </>
      )}
      {name === 'radio' && (
        <>
          <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
          <path d="M8.1 7.9a5.8 5.8 0 0 0 0 8.2m7.8-8.2a5.8 5.8 0 0 1 0 8.2M5.1 5a10 10 0 0 0 0 14M18.9 5a10 10 0 0 1 0 14" />
        </>
      )}
      {name === 'article' && (
        <path d="M4 5h16v14H4zM8 9h3v4H8zM14 9h3M14 12h3M8 16h9" />
      )}
      {name === 'menu' && <path d="M3 6h18M3 12h18M3 18h18" />}
      {name === 'close' && <path d="m6 6 12 12M18 6 6 18" />}
      {name === 'building' && (
        <path d="M4 21h16M6 21V4l12-1v18M9 8h1m3 0h1M9 12h1m3 0h1M9 16h1m3 0h1" />
      )}
      {name === 'layers' && (
        <path d="m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5" />
      )}
      {name === 'check' && <path d="m4.5 12 5 5 10-11" />}
      {name === 'book' && (
        <path d="M4 4h13a2 2 0 0 1 2 2v14H6a2 2 0 0 1-2-2zM4 17h15M8 8h7M8 11h5" />
      )}
      {name === 'arrow-right' && (
        <path d="M5 12h14M13 6l6 6-6 6" />
      )}
      {name === 'star' && (
        <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" />
      )}
      {name === 'shield' && (
        <>
          <path d="M12 3 4.5 6.5v5.3c0 4.9 3.2 8.9 7.5 10.2 4.3-1.3 7.5-5.3 7.5-10.2V6.5z" />
          <path d="m9 12 2 2 4-4" />
        </>
      )}
      {name === 'users' && (
        <>
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
          <circle cx="16.5" cy="9.5" r="2.3" />
          <path d="M16.5 14a4.5 4.5 0 0 1 4 4.5" />
        </>
      )}
      {name === 'mail' && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2.5" />
          <path d="m4 7 8 6 8-6" />
        </>
      )}
      {name === 'home' && (
        <>
          <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z" />
        </>
      )}
      {name === 'award' && (
        <>
          <circle cx="12" cy="8.5" r="5.5" />
          <path d="M8.5 13.5 7 21l5-2.5L17 21l-1.5-7.5" />
        </>
      )}
      {name === 'chevron-down' && <path d="m6 9 6 6 6-6" />}
      {name === 'sliders' && (
        <>
          <path d="M4 7h16M4 17h16" />
          <circle cx="9" cy="7" r="2.2" fill="currentColor" stroke="none" />
          <circle cx="15" cy="17" r="2.2" fill="currentColor" stroke="none" />
        </>
      )}
      {name === 'info' && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 11v5M12 8h.01" />
        </>
      )}
      {name === 'bolt' && (
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
      )}
    </svg>
  );
}
