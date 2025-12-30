import "../styles/CTA.css";

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta-container">
        <h2>Ready to Build Something Amazing?</h2>
        <p className="cta-description">
          Join thousands of developers who are already creating stunning web experiences
        </p>
        <button className="cta-button">
          Get Started Now
          <span className="button-arrow">→</span>
        </button>
      </div>
    </section>
  );
}