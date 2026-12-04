
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Laptops",
    description: "Work, create and achieve more.",
    image: "photo-1496181133206-80ce9b88a853",
  },
  {
    name: "Smartphones",
    description: "Stay connected and inspired.",
    image: "photo-1511707171634-5f897ff02aa9",
  },
  {
    name: "Tablets",
    description: "Power and portability together.",
    image: "photo-1544244015-0df4b3ffc6b0",
  },
  {
    name: "Gaming Consoles",
    description: "Take your gaming further.",
    image: "photo-1592840496694-26d035b52b48",
  },
  {
    name: "Speakers & Audio",
    description: "Sound that brings moments alive.",
    image: "photo-1608043152269-423dbba4e7e1",
  },
  {
    name: "Televisions",
    description: "Entertainment for every home.",
    image: "photo-1593359677879-a4bb92f829d1",
  },
];

export default function Categories() {
  return (
    <section className="section categories-section">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-label">EXPLORE OUR COLLECTION</span>
            <h2>Technology for <span>every lifestyle.</span></h2>
            <p>
              Discover electronics and gadgets for work,
              entertainment and everyday life.
            </p>
          </div>

          <Link to="/products" className="text-link">
            Explore all products <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="category-grid">
          {categories.map((item, index) => (
            <Link to="/products" className="category-card" key={item.name}>
              <img
                src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=85`}
                alt={item.name}
                loading="lazy"
              />

              <div className="category-shade" />
              <span className="category-number">0{index + 1}</span>

              <div className="category-info">
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="category-arrow">
                  <ArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
