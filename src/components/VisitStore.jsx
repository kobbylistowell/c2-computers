
import { MapPin, Phone, MessageCircle } from "lucide-react";

export default function VisitStore() {
  return (
    <section className="visit-section">
      <div className="container visit-grid">

        <div className="visit-content">
          <span className="section-label">WE'D LOVE TO SEE YOU</span>

          <h2>
            Come and discover technology <span>for less.</span>
          </h2>

          <p>
            Visit C2 Computers at Kwashieman, Accra.
            Explore our selection of brand-new and home-used electronics.
          </p>

          <div className="visit-detail">
            <MapPin />
            <div>
              <strong>Visit our shop</strong>
              <span>Kwashieman, Accra, Ghana</span>
            </div>
          </div>

          <div className="visit-detail">
            <Phone />
            <div>
              <strong>Call us</strong>
              <span>054 581 0477</span>
            </div>
          </div>

          <div className="visit-actions">
            <a href="tel:0545810477" className="button-primary">
              Call the Shop <Phone size={17} />
            </a>

            <a
              href="https://wa.me/233545810477"
              className="button-outline"
            >
              WhatsApp <MessageCircle size={17} />
            </a>
          </div>
        </div>

        <div className="visit-image">
          <video
            className="visit-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          >
            <source src="/videos/offer-14.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>

          <div className="visit-image-overlay">
            <MapPin />
            <span>C2 COMPUTERS</span>
            <small>KWASHIEMAN · ACCRA</small>
          </div>
        </div>

      </div>
    </section>
  );
}
