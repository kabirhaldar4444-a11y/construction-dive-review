import React from 'react';

export function PageLead({
  kicker,
  title,
  deck,
}: {
  kicker: string;
  title: string;
  deck?: string;
}) {
  return (
    <div className="page-lead">
      <p className="eyebrow">
        <i />
        {kicker}
      </p>
      <h1>{title}</h1>
      {deck && <p className="lead-deck">{deck}</p>}
    </div>
  );
}

