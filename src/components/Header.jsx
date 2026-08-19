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

export default Header