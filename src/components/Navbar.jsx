
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Phone, Music2 } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Quality Gadgets. Unbeatable Prices.</span>
          <a href="tel:0545810477">
            <Phone size={14} /> 054 581 0477
          </a>
        </div>
      </div>

      <header className="navbar">
        <div className="container nav-inner">
          <Link to="/" className="brand" onClick={closeMenu}>
            <span className="brand-icon">C2</span>
            <span>
              <strong>COMPUTERS</strong>
              <small>TECHNOLOGY & MORE</small>
            </span>
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label="Toggle navigation"
          >
            {open ? <X /> : <Menu />}
          </button>

          <nav className={open ? "nav-links active" : "nav-links"}>
            <NavLink to="/" end onClick={closeMenu}>Home</NavLink>
            <NavLink to="/about" onClick={closeMenu}>About Us</NavLink>
            <NavLink to="/products" onClick={closeMenu}>Products</NavLink>
            <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>

            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noreferrer"
              className="nav-social"
              aria-label="TikTok"
            >
              <Music2 size={19} />
            </a>

            <a href="https://wa.me/233545810477" className="nav-cta">
              Contact Us <span>↗</span>
            </a>
          </nav>
        </div>
      </header>
    </>
  );
}
