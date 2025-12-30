import "../styles/Pricing.css";

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    features: ["5 Projects", "Basic Support", "Core Features", "Monthly Updates"],
    popular: false
  },
  {
    name: "Professional",
    price: "$79",
    features: ["Unlimited Projects", "Priority Support", "Advanced Features", "Daily Updates", "Custom Integration"],
    popular: true
  },
  {
    name: "Enterprise",
    price: "$199",
    features: ["Everything in Pro", "Dedicated Manager", "Custom Development", "SLA Guarantee", "White Label"],
    popular: false
  }
];

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="pricing-header">
        <h2>Simple Pricing</h2>
        <p className="pricing-subtitle">Choose the perfect plan for your needs</p>
      </div>

      <div className="pricing-grid">
        {pricingPlans.map((plan, i) => (
          <div 
            key={i}
            className={`pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
          >
            {plan.popular && (
              <div className="popular-badge">Most Popular</div>
            )}
            <h3 className="plan-name">{plan.name}</h3>
            <div className="plan-price">
              <span className="price-amount">{plan.price}</span>
              <span className="price-period">/month</span>
            </div>
            <ul className="plan-features">
              {plan.features.map((feature, j) => (
                <li key={j}>
                  <span className="feature-check">✓</span>
                  {feature}
                </li>
              ))}
            </ul>
            <button className={`plan-button ${plan.popular ? 'plan-button-popular' : ''}`}>
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}