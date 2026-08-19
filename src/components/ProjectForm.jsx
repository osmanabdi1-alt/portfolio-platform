import { useState } from 'react'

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
        <label htmlFor="title">
          Project Title *
        </label>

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
        <label htmlFor="category">
          Category *
        </label>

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
        <label htmlFor="description">
          Description *
        </label>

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
        <label htmlFor="image">
          Image URL
        </label>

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

export default ProjectForm