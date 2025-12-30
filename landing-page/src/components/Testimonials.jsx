import { useEffect, useState } from "react";
import "../styles/Testimonials.css";

const testimonials = [
  {
    text: "This platform completely transformed how we approach web development. Game changer!",
    author: "Sarah Chen",
    role: "CTO at TechFlow",
    rating: 5
  },
  {
    text: "Beautiful design, clean code, and exceptional performance. Everything we needed.",
    author: "Michael Torres",
    role: "Lead Developer at StartupHub",
    rating: 5
  },
  {
    text: "The perfect solution for modern startups. Saved us months of development time.",
    author: "Emily Watson",
    role: "Founder of InnovateLabs",
    rating: 5
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials-header">
        <h2>What Users Say</h2>
        <p className="testimonials-subtitle">Trusted by thousands of satisfied customers</p>
      </div>

      <div className="testimonial-wrapper">
        <div className="testimonial-card">
          <div className="star-rating">
            {[...Array(testimonials[index].rating)].map((_, i) => (
              <span key={i} className="star">★</span>
            ))}
          </div>
          <p className="testimonial-text">"{testimonials[index].text}"</p>
          <div className="testimonial-author">
            <div className="author-name">{testimonials[index].author}</div>
            <div className="author-role">{testimonials[index].role}</div>
          </div>
        </div>

        {/* Indicators */}
        <div className="testimonial-indicators">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`indicator ${i === index ? 'indicator-active' : ''}`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}