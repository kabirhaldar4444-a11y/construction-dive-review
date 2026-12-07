import React from 'react';

export function PageLead({
  kicker,
  title,
  deck,
  compact = false,
}: {
  kicker: string;
  title: string;
  deck?: string;
  compact?: boolean;
}) {
  return (
    <div
      className={`page-lead page-lead-banner${compact ? ' is-compact' : ''}`}
    >
      <p className="eyebrow">
        <i />
        {kicker}
      </p>
      <h1>{title}</h1>
      {deck && <p className="lead-deck">{deck}</p>}
    </div>
  );
}
