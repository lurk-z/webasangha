function ProjectCard({ project, index = 0 }) {
  return (
    <article className="project-card" style={{ animationDelay: `${index * 0.09}s` }}>
      <img className="project-image" src={project.image} alt={project.alt} />
      <div className="project-body">
        <div className="project-topline">
          <span className="chip chip-strong">{project.stage}</span>
          <span className="muted">{project.timeline}</span>
        </div>
        <h3>{project.name}</h3>
        <p className="card-summary">{project.summary}</p>
        <div className="project-metrics">
          <div>
            <span className="metric-label">ทำเล</span>
            <strong>{project.location}</strong>
          </div>
          <div>
            <span className="metric-label">เริ่มต้น</span>
            <strong>{project.startingPrice}</strong>
          </div>
          <div>
            <span className="metric-label">ผลตอบแทนคาดการณ์</span>
            <strong>{project.roi}</strong>
          </div>
        </div>
        <div className="chip-row">
          {project.highlights.map((highlight) => (
            <span key={highlight} className="chip">
              {highlight}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
