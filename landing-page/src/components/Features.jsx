import "../styles/Features.css";

const features = [
  { 
    title: "Lightning Fast", 
    icon: "⚡", 
    description: "Optimized performance with cutting-edge technology for instant load times.",
    color: "yellow"
  },
  { 
    title: "Fully Responsive", 
    icon: "📱", 
    description: "Seamless experience across all devices from mobile to desktop.",
    color: "blue"
  },
  { 
    title: "Smart Architecture", 
    icon: "🧠", 
    description: "Clean, maintainable code structure built for scalability.",
    color: "green"
  },
  { 
    title: "Rocket Powered", 
    icon: "🚀", 
    description: "Deploy with confidence using modern CI/CD pipelines.",
    color: "pink"
  },
];

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="features-header">
        <h2>Why Choose Us</h2>
        <p className="features-subtitle">Powerful features that make a difference</p>
      </div>
      
      <div className="feature-grid">
        {features.map((f, i) => (
          <div className="feature-card" key={i} data-color={f.color}>
            <div className="feature-icon-wrapper">
              <span className="feature-icon">{f.icon}</span>
            </div>
            <h3>{f.title}</h3>
            <p>{f.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}