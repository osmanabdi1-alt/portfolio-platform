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
            Explore our collection of creative projects,
            digital experiences, branding concepts, and
            modern designs.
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

export default Hero