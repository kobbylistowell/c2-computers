import { ShieldCheck, BadgeCheck, Headphones } from "lucide-react";

function About() {
  return (
    <section className="about-section section">
      <div className="container">
        <div className="about-grid">
          <div className="about-image">
            <video
              className="about-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            >
              <source src="/videos/offer-8.mp4" type="video/mp4" />
              Your browser does not support video playback.
            </video>

            <div className="about-image-label">
              <strong>C2</strong>
              <span>COMPUTERS</span>
            </div>
          </div>

          <div className="about-content">
            <span className="section-label">ABOUT C2 COMPUTERS</span>

            <h2>
              Technology with <span>personal service.</span>
            </h2>

            <p>
              At C2 Computers, we believe quality technology should be
              accessible and affordable. We offer a range of brand-new
              and home-used electronics to meet different needs and budgets.
            </p>

            <p>
              From laptops and smartphones to televisions, tablets,
              gaming consoles and accessories, we help customers find
              devices that suit their needs.
            </p>

            <div className="about-features">
              <div>
                <ShieldCheck />
                <span>Affordable technology</span>
              </div>

              <div>
                <BadgeCheck />
                <span>Brand-new and home-used options</span>
              </div>

              <div>
                <Headphones />
                <span>Friendly customer service</span>
              </div>
            </div>

            <p className="about-slogan">
              Truth Will Always Defeat the Lies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;