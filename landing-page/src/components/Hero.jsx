import "../styles/Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-badge">
          <span className="badge-icon">✨</span>
          <span className="badge-text">New: AI-Powered Design System</span>
        </div>
        
        <h1 className="hero-title">
          Build Stunning
          <span className="gradient-text"> Landing Pages</span>
        </h1>
        
        <p className="hero-description">
          A modern, responsive solution crafted with React and cutting-edge design principles. 
          Transform your ideas into reality.
        </p>

        <div className="hero-buttons">
          <button className="primary">
            Start Free Trial
            <span className="button-arrow">→</span>
          </button>
          <button className="secondary">Watch Demo</button>
        </div>

        {/* Stats Section */}
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-number">99%</div>
            <div className="stat-label">Uptime</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">50K+</div>
            <div className="stat-label">Active Users</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4.9★</div>
            <div className="stat-label">Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
}