import ProjectCard from './ProjectCard'

function ProjectList({ projects }) {
  return (
    <div className="projects-grid">
      {projects.length > 0 ? (
        projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))
      ) : (
        <div className="no-results">
          <h3>No projects found</h3>
          <p>
            Try searching for another project or category.
          </p>
        </div>
      )}
    </div>
  )
}

export default ProjectList