
import { Link } from "react-router-dom";
import { Phone, MapPin, Music2, ArrowUpRight } from "lucide-react";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            C2 <span>COMPUTERS</span>
          </Link>

          <p>
            Quality gadgets at affordable prices. Visit us for brand-new
            and home-used electronics.
          </p>

          <p className="footer-slogan">
            Truth Will Always Defeat the Lies.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/products">Products</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>

          <a href="tel:0545810477">
            <Phone size={17} />
            054 581 0477
          </a>

          <p>
            <MapPin size={17} />
            Kwashieman, Accra, Ghana
          </p>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
          >
            <Music2 size={17} />
            Follow us on TikTok
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} C2 Computers. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
