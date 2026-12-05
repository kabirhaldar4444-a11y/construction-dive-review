'use client';

import React from 'react';
import { Icon } from './Icons';
import { useSaved } from './SavedProvider';

export function SaveButton({
  type,
  id,
  title,
  withText = false,
}: {
  type: 'project' | 'story';
  id: string;
  title: string;
  withText?: boolean;
}) {
  const { isSaved, toggleSaved } = useSaved();
  const key = `${type}/${id}`;
  const active = isSaved(key);

  return (
    <button
      type="button"
      className={`save-button ${withText ? 'text-save' : ''}`}
      aria-label={`Save ${title}`}
      aria-pressed={active}
      data-save={key}
      title={active ? 'Remove from saved' : 'Save for later'}
      onClick={() => toggleSaved(key)}
    >
      <Icon name="bookmark" />
      {withText && <span>{active ? 'Saved' : 'Save'}</span>}
    </button>
  );
}

