
import { MapPin, Phone, MessageCircle, Music2 } from "lucide-react";

export default function Contact() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-label">WE ARE HERE FOR YOU</span>
          <h1>Let's Talk.</h1>
          <p>Questions about our products? Get in touch with us.</p>
        </div>
      </section>

      <section className="contact-section section">
        <div className="container contact-grid">
          <div>
            <span className="section-label">CONTACT INFORMATION</span>
            <h2>Get in touch with C2 Computers.</h2>
            <p>We welcome your enquiries. Contact us or visit our physical shop.</p>

            <div className="contact-item">
              <MapPin />
              <div><strong>Our Location</strong><span>Kwashieman, Accra, Ghana</span></div>
            </div>

            <div className="contact-item">
              <Phone />
              <div><strong>Phone</strong><span>054 581 0477</span></div>
            </div>

            <div className="contact-item">
              <MessageCircle />
              <div><strong>WhatsApp</strong><span>Chat with C2 Computers</span></div>
            </div>

            <div className="contact-item">
              <Music2 />
              <div><strong>TikTok</strong><span>Follow our product promotions</span></div>
            </div>
          </div>

          <div className="contact-card">
            <h3>How can we help?</h3>
            <p>Reach us directly using any of the options below.</p>

            <a href="tel:0545810477" className="button-primary contact-button">
              <Phone /> Call 054 581 0477
            </a>

            <a href="https://wa.me/233545810477" className="button-dark contact-button">
              <MessageCircle /> Chat on WhatsApp
            </a>

            <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" className="button-outline contact-button">
              <Music2 /> Find us on TikTok
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
