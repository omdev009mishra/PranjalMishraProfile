import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects'
import './projects.css'

const MAX_FEATURED_TAGS = 5
const MAX_COMPACT_TAGS = 3

function StatusBadge({ status, achievement }) {
  if (achievement) {
    return (
      <span className="proj-badge proj-badge--achievement">
        <i className="fa-solid fa-award" aria-hidden="true"></i>
        {achievement}
      </span>
    )
  }

  if (!status) return null

  const normalized = status.toLowerCase().includes('development')
    ? 'development'
    : status.toLowerCase().includes('live')
      ? 'live'
      : 'completed'

  return (
    <span className={`proj-badge proj-badge--${normalized}`}>
      <span className="proj-badge-dot" aria-hidden="true"></span>
      {status}
    </span>
  )
}

function ProjectCard({ project, featured = false, onOpen }) {
  const maxTags = featured ? MAX_FEATURED_TAGS : MAX_COMPACT_TAGS
  const visibleTech = project.technologies.slice(0, maxTags)
  const remainingCount = project.technologies.length - visibleTech.length
  const hasExternalLinks = Boolean(project.githubUrl || project.liveUrl)

  const handleCardKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onOpen(project)
    }
  }

  return (
    <article
      className={`project-card proj-card ${featured ? 'proj-card--featured' : 'proj-card--compact'}`}
      onClick={() => onOpen(project)}
      onKeyDown={handleCardKeyDown}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${project.title}`}
    >
      <div
        className="proj-media"
        style={project.imageBg ? { backgroundColor: project.imageBg } : undefined}
      >
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt || `${project.title} preview`}
            className={`proj-media-img ${project.imageFit === 'contain' ? 'proj-media-img--contain' : ''}`}
            loading="eager"
            decoding="sync"
          />
        ) : (
          <div className="proj-media-placeholder" aria-hidden="true">
            <i className={project.fallbackIcon || 'fa-solid fa-code'}></i>
          </div>
        )}
        <div className="proj-media-overlay" aria-hidden="true">
          <span className="proj-media-cue">
            View Case Study <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </span>
        </div>
      </div>

      <div className="proj-body">
        <div className="proj-meta-row">
          <span className="proj-category">{project.category}</span>
          <StatusBadge status={project.status} achievement={project.badge} />
        </div>

        <h3 className="proj-title">{project.title}</h3>

        {featured && project.tagline && (
          <p className="proj-tagline">{project.tagline}</p>
        )}

        <p className="proj-desc">{project.shortDescription}</p>

        {featured && project.cardHighlights?.length > 0 && (
          <ul className="proj-highlights" aria-label={`${project.title} highlights`}>
            {project.cardHighlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        <div className="proj-tags" aria-label="Technologies used">
          {visibleTech.map((tech) => (
            <span key={tech} className="proj-tag">
              {tech}
            </span>
          ))}
          {remainingCount > 0 && (
            <span className="proj-tag proj-tag--more">+{remainingCount} more</span>
          )}
        </div>

        <div className="proj-actions" onClick={(e) => e.stopPropagation()}>
          <button
            type="button"
            className="proj-btn proj-btn--primary"
            onClick={() => onOpen(project)}
          >
            Details
            <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </button>

          {hasExternalLinks && (
            <div className="proj-icon-links">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  className="proj-btn proj-btn--secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} live demo`}
                >
                  <i className="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                  Demo
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  className="proj-btn proj-btn--secondary"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.title} GitHub repository`}
                >
                  <i className="fa-brands fa-github" aria-hidden="true"></i>
                  GitHub
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null)
  const [activeImageIndex, setActiveImageIndex] = useState(0)

  const gallery = project.screenshots?.length
    ? project.screenshots
    : project.image
      ? [{ src: project.image, alt: project.imageAlt || `${project.title} preview`, caption: project.imageCaption }]
      : []

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeBtnRef.current?.focus()

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const activeImage = gallery[activeImageIndex] || null
  const activeFit = activeImage?.fit || project.imageFit || 'cover'
  const activeBg = activeImage?.bg || project.imageBg

  return createPortal(
    <div
      className="proj-modal-overlay"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="proj-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="proj-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="proj-modal-header">
          <div className="proj-modal-heading">
            <div className="proj-modal-meta">
              <span className="proj-category">{project.category}</span>
              <StatusBadge status={project.status} achievement={project.badge} />
            </div>
            <h3 id="proj-modal-title" className="proj-modal-title">
              {project.title}
            </h3>
            {project.achievementDetail && (
              <p className="proj-modal-achievement">
                <i className="fa-solid fa-trophy" aria-hidden="true"></i>
                {project.achievementDetail}
              </p>
            )}
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            className="proj-modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <i className="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div className="proj-modal-scroll">
          {activeImage && (
            <figure className="proj-modal-figure">
              <div
                className="proj-modal-image-frame"
                style={activeBg ? { backgroundColor: activeBg } : undefined}
              >
                <img
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className={`proj-modal-image ${activeFit === 'contain' ? 'proj-media-img--contain' : ''}`}
                  loading="eager"
                />
              </div>
              {activeImage.caption && (
                <figcaption className="proj-modal-caption">
                  {activeImage.caption}
                </figcaption>
              )}
              {gallery.length > 1 && (
                <div className="proj-modal-thumbs" role="tablist" aria-label="Project screenshots">
                  {gallery.map((shot, idx) => (
                    <button
                      key={shot.alt}
                      type="button"
                      role="tab"
                      aria-selected={idx === activeImageIndex}
                      className={`proj-modal-thumb ${idx === activeImageIndex ? 'is-active' : ''}`}
                      onClick={() => setActiveImageIndex(idx)}
                    >
                      <img src={shot.src} alt={`Thumbnail ${idx + 1}: ${shot.alt}`} />
                    </button>
                  ))}
                </div>
              )}
            </figure>
          )}

          <div className="proj-modal-grid">
            <section className="proj-modal-block">
              <h4>Overview</h4>
              <p>{project.overview}</p>
            </section>

            {project.problemStatement && (
              <section className="proj-modal-block">
                <h4>Problem Statement</h4>
                <p>{project.problemStatement}</p>
              </section>
            )}
          </div>

          {project.contribution && (
            <section className="proj-modal-block proj-modal-callout">
              <h4>My Contribution</h4>
              <p>{project.contribution}</p>
            </section>
          )}

          {project.featureGroups?.length > 0 ? (
            <section className="proj-modal-block">
              <h4>Features & Roadmap</h4>
              {project.statusNote && (
                <p className="proj-status-note">
                  <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
                  {project.statusNote}
                </p>
              )}
              <div className="proj-feature-groups">
                {project.featureGroups.map((group) => (
                  <div key={group.label} className="proj-feature-group">
                    <div className="proj-feature-group-head">
                      <span className={`proj-feature-status proj-feature-status--${group.tone}`}>
                        {group.label}
                      </span>
                    </div>
                    <ul className="proj-modal-list">
                      {group.items.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ) : project.features?.length > 0 ? (
            <section className="proj-modal-block">
              <h4>Key Features</h4>
              <ul className="proj-modal-list proj-modal-list--grid">
                {project.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>
          ) : null}

          <section className="proj-modal-block">
            <h4>Technologies Used</h4>
            <div className="proj-tags proj-tags--modal">
              {project.technologies.map((tech) => (
                <span key={tech} className="proj-tag proj-tag--modal">
                  {tech}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="proj-modal-footer">
          <div className="proj-modal-links">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                className="proj-btn proj-btn--primary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-solid fa-up-right-from-square" aria-hidden="true"></i>
                Live Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                className="proj-btn proj-btn--secondary"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-github" aria-hidden="true"></i>
                View on GitHub
              </a>
            )}
            {!project.liveUrl && !project.githubUrl && (
              <span className="proj-no-link-note">
                <i className="fa-solid fa-lock" aria-hidden="true"></i>
                {project.linksNote || 'Source repository and live demo links are not publicly shared yet.'}
              </span>
            )}
          </div>

          <button
            type="button"
            className="proj-btn proj-btn--ghost"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const filteredProjects = PROJECTS.filter((project) => {
    if (activeCategory === 'all') return true
    return project.filterTags.includes(activeCategory)
  })

  const featuredProjects = filteredProjects.filter((p) => p.featured)
  const otherProjects = filteredProjects.filter((p) => !p.featured)

  return (
    <div className="proj-section">
      <p className="proj-intro">
        Selected work spanning <strong>AI/ML systems</strong>, <strong>healthcare technology</strong>,{' '}
        <strong>iOS product development</strong>, and practical software engineering.
      </p>

      <div className="proj-filters" role="tablist" aria-label="Filter projects by category">
        {PROJECT_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id
          const count = cat.id === 'all'
            ? PROJECTS.length
            : PROJECTS.filter((p) => p.filterTags.includes(cat.id)).length

          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`proj-filter-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
            >
              <span>{cat.label}</span>
              <span className="proj-filter-count">{count}</span>
            </button>
          )
        })}
      </div>

      {featuredProjects.length > 0 && (
        <div className="proj-group">
          <div className="proj-group-header">
            <span className="proj-group-label">Featured Work</span>
            <span className="proj-group-line" aria-hidden="true"></span>
          </div>
          <div className={`proj-grid-featured ${featuredProjects.length === 1 ? 'proj-grid-featured--single' : ''}`}>
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        </div>
      )}

      {otherProjects.length > 0 && (
        <div className="proj-group">
          <div className="proj-group-header">
            <span className="proj-group-label">
              {featuredProjects.length > 0 ? 'More Projects' : 'Projects'}
            </span>
            <span className="proj-group-line" aria-hidden="true"></span>
          </div>
          <div className={`proj-grid-compact ${otherProjects.length === 1 ? 'proj-grid-compact--single' : ''}`}>
            {otherProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        </div>
      )}

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}
