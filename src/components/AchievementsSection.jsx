import { ACHIEVEMENTS_AND_CERTIFICATIONS } from '../data/achievements'
import './achievements.css'

export default function AchievementsSection() {
  return (
    <div className="ach-section">
      <div className="ach-group-header">
        <span className="ach-group-label">Achievements &amp; Certifications</span>
        <span className="ach-group-line" aria-hidden="true"></span>
      </div>

      <div className="ach-grid">
        {ACHIEVEMENTS_AND_CERTIFICATIONS.map((item) => (
          <article key={item.id} className="ach-card">
            <div className="ach-card-top">
              <div className="ach-icon-box" aria-hidden="true">
                <i className={item.icon}></i>
              </div>
              <div className="ach-badges">
                <span className="ach-type">{item.type}</span>
                <span
                  className={`ach-pill ${
                    item.type === 'Achievement' ? 'ach-pill--accent' : 'ach-pill--neutral'
                  }`}
                >
                  {item.badge}
                </span>
              </div>
            </div>

            <h3 className="ach-card-title">{item.title}</h3>
            <p className="ach-card-issuer">{item.issuer}</p>
            <p className="ach-card-desc">{item.description}</p>

            {item.linkedinUrl && (
              <div className="ach-card-footer">
                <a
                  href={item.linkedinUrl}
                  className="ach-linkedin-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
                  View LinkedIn Post
                  <i className="fa-solid fa-arrow-up-right-from-square ach-ext-icon" aria-hidden="true"></i>
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
