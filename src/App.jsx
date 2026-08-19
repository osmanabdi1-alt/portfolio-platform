import { useState } from 'react'
import './App.css'

const initialProjects = [
  {
    id: 1,
    title: 'Creative Brand Identity',
    category: 'Branding',
    description:
      'A modern visual identity designed to give a creative company a strong and memorable brand presence.',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    title: 'Modern Web Experience',
    category: 'Web Design',
    description:
      'A responsive website focused on clean layouts, simple navigation, and an engaging user experience.',
    image:
      'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    title: 'Mobile App Design',
    category: 'UI/UX',
    description:
      'A user-friendly mobile interface created with accessibility, usability, and visual consistency in mind.',
    image:
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=80',
  },
]

function Header() {
  return (
    <header className="header">
      <div className="container nav-container">
        <a href="#home" className="logo">
          Creative<span>Studio</span>
        </a>

        <nav className="navigation">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#add-project">Add Project</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-content">
        <div className="hero-text">
          <p className="eyebrow">CREATIVE PORTFOLIO</p>

          <h1>
            We create ideas
            <span> that stand out.</span>
          </h1>

          <p className="hero-description">
            Explore our collection of creative projects, digital experiences,
            branding concepts, and modern designs.
          </p>

          <a href="#projects" className="primary-button">
            Explore Projects
          </a>
        </div>

        <div className="hero-visual">
          <div className="hero-card card-one">BRAND</div>
          <div className="hero-card card-two">DIGITAL</div>
          <div className="hero-card card-three">CREATIVE</div>
        </div>
      </div>
    </section>
  )
}

function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-container">
      <label htmlFor="project-search">Search projects</label>

      <input
        id="project-search"
        type="text"
        placeholder="Search by project name, category..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  )
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-image-container">
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
        />
      </div>

      <div className="project-content">
        <p className="project-category">{project.category}</p>

        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <button type="button" className="view-button">
          View Project →
        </button>
      </div>
    </article>
  )
}

function ProjectList({ projects }) {
  return (
    <div className="projects-grid">
      {projects.length > 0 ? (
        projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))
      ) : (
        <div className="no-results">
          <h3>No projects found</h3>
          <p>Try searching for another project or category.</p>
        </div>
      )}
    </div>
  )
}

function ProjectForm({ onAddProject }) {
  const [formData, setFormData] = useState({
    title: '',
    category: '',
    description: '',
    image: '',
  })

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (
      !formData.title.trim() ||
      !formData.category.trim() ||
      !formData.description.trim()
    ) {
      alert('Please fill in all required fields.')
      return
    }

    const newProject = {
      id: Date.now(),
      title: formData.title,
      category: formData.category,
      description: formData.description,
      image:
        formData.image ||
        'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80',
    }

    onAddProject(newProject)

    setFormData({
      title: '',
      category: '',
      description: '',
      image: '',
    })
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="title">Project Title *</label>

        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. E-commerce Website"
          value={formData.title}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="category">Category *</label>

        <input
          id="category"
          name="category"
          type="text"
          placeholder="e.g. Web Design"
          value={formData.category}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description *</label>

        <textarea
          id="description"
          name="description"
          rows="5"
          placeholder="Describe your project..."
          value={formData.description}
          onChange={handleChange}
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Image URL</label>

        <input
          id="image"
          name="image"
          type="url"
          placeholder="https://example.com/image.jpg"
          value={formData.image}
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="submit-button">
        + Add Project
      </button>
    </form>
  )
}

function App() {
  const [projects, setProjects] = useState(initialProjects)
  const [searchTerm, setSearchTerm] = useState('')

  const handleAddProject = (newProject) => {
    setProjects((previousProjects) => [
      newProject,
      ...previousProjects,
    ])
  }

  const filteredProjects = projects.filter((project) => {
    const search = searchTerm.toLowerCase()

    return (
      project.title.toLowerCase().includes(search) ||
      project.category.toLowerCase().includes(search) ||
      project.description.toLowerCase().includes(search)
    )
  })

  return (
    <div className="app">
      <Header />

      <main>
        <Hero />

        <section id="projects" className="projects-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <p className="eyebrow">OUR WORK</p>
                <h2>Featured Projects</h2>
              </div>

              <p>
                Discover some of our latest creative work and digital
                experiences.
              </p>
            </div>

            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />

            <ProjectList projects={filteredProjects} />
          </div>
        </section>

        <section id="add-project" className="add-project-section">
          <div className="container add-project-container">
            <div className="form-introduction">
              <p className="eyebrow">PORTFOLIO MANAGEMENT</p>

              <h2>Add a New Project</h2>

              <p>
                Have you completed a new project? Add it to the portfolio
                using the form.
              </p>
            </div>

            <ProjectForm onAddProject={handleAddProject} />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p>© 2026 CreativeStudio. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App