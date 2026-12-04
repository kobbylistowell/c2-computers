
import Categories from "../components/Categories";
import { Link } from "react-router-dom";

export default function Products() {
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="section-label">DISCOVER OUR RANGE</span>
          <h1>Our Products</h1>
          <p>Explore our selection of brand-new and home-used electronics.</p>
        </div>
      </section>
      <Categories />
      <section className="products-note">
        <h2>Looking for something specific?</h2>
        <p>Contact our team to enquire about product availability and prices.</p>
        <Link to="/contact" className="button-primary">Contact C2 Computers ↗</Link>
      </section>
    </>
  );
}
