import React from 'react';
import Link from 'next/link';
import { Icon } from './Icons';
import { customerRatingByProject } from '@/lib/review-summaries';
import { companyById, type Project } from '@/lib/site-data';

export function ProjectCard({ project }: { project: Project }) {
  const company = companyById[project.company];
  const sub = project.subcontractor ? companyById[project.subcontractor] : null;
  const rating = customerRatingByProject[project.id];

  return (
    <article className="project-card">
      <div className="card-visual">
        <Link
          href={`/project/${project.id}`}
          className="card-photo-link"
          tabIndex={-1}
          aria-hidden="true"
        >
          <img
            src={`/assets/${project.image}`}
            alt=""
            loading="lazy"
            className={`photo-${project.id}`}
          />
        </Link>
        <span className="image-tag">
          <span className="image-tag-dot" aria-hidden="true" />
          {project.sector}
        </span>
        <div className="card-visual-actions">
          <Link
            href={`/project/${project.id}`}
            className="card-arrow-btn"
            aria-label={`Read ${project.title} review`}
          >
            <Icon name="arrow-right" />
          </Link>
        </div>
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
        <div className="card-foot">
          {rating ? (
            <span className="card-rating">
              <span className="card-rating-star" aria-hidden="true">
                ★
              </span>
              {rating.avg.toFixed(1)}{' '}
              <span>
                ({rating.count} {rating.count === 1 ? 'review' : 'reviews'})
              </span>
            </span>
          ) : (
            <span className="card-rating">
              <span>Verified review</span>
            </span>
          )}
          <Link className="card-read-link" href={`/project/${project.id}`}>
            Details
            <Icon name="arrow-right" />
          </Link>
        </div>
      </div>
    </article>
  );
}
