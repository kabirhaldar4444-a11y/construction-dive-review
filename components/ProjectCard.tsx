import React from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import { SaveButton } from './SaveButton';
import { companyById, type Project } from '@/lib/site-data';

export function ProjectCard({ project }: { project: Project }) {
  const company = companyById[project.company];
  const sub = project.subcontractor ? companyById[project.subcontractor] : null;

  return (
    <article className="project-card">
      <div className="card-visual">
        <Link href={`/project/${project.id}`} tabIndex={-1} aria-hidden="true">
          <img
            src={`/assets/${project.image}`}
            alt=""
            loading="lazy"
            className={`photo-${project.id}`}
          />
        </Link>
        <span className="image-tag">{project.sector}</span>
        <SaveButton type="project" id={project.id} title={project.title} />
      </div>
      <div className="card-copy">
        <div className="card-meta">
          {company.short}
          {sub ? ` · Sub: ${sub.short}` : ''}
          <span className="meta-line" />
          {project.status}
        </div>
        <h3>
          <Link href={`/project/${project.id}`}>{project.title}</Link>
        </h3>
        <span className="location">
          <Icon name="pin" />
          {project.place}
        </span>
        <p>{project.deck}</p>
      </div>
    </article>
  );
}

