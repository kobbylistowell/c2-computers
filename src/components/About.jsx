
import { ArrowUpRight, ShieldCheck, Tag, Headphones } from "lucide-react";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <section className="about-section section">
      <div className="container about-grid">

        <div className="about-image">
          <video
            className="about-video"
            src="/videos/offer-11.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />

          <div className="about-image-label">
            <strong>C2</strong>
            <span>COMPUTERS</span>
          </div>
        </div>

        <div className="about-content">
          <span className="section-label">GET TO KNOW US</span>

          <h2>
            Technology should be <span>accessible to everyone.</span>
          </h2>

          <p>
            At C2 Computers, we believe everyone deserves access to
            quality technology at affordable prices.
          </p>

          <p>
            We offer a wide selection of brand-new and home-used
            electronics, including laptops, smartphones, tablets,
            televisions, gaming consoles and accessories.
          </p>

          <div className="about-features">
            <div><ShieldCheck /><span>Quality-conscious selection</span></div>
            <div><Tag /><span>Affordable prices</span></div>
            <div><Headphones /><span>Customer-focused service</span></div>
          </div>

          <Link to="/about" className="button-dark">
            More About Us <ArrowUpRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}
