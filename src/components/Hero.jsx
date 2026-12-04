
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

const slides = [
  {
    type: "image",
    eyebrow: "DISCOVER THE DIFFERENCE",
    title: "Technology.\nMade Affordable.",
    description:
      "Discover laptops, smartphones and everyday technology at prices that make sense.",
    category: "LAPTOPS & COMPUTERS",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=2000&q=90",
  },

  {
    type: "video",
    eyebrow: "EXPLORE OUR COLLECTION",
    title: "Quality Gadgets.\nAmazing Prices.",
    description:
      "Discover exciting deals on quality electronics at C2 Computers.",
    category: "SPECIAL OFFERS",
    video: "/videos/offer-12.mp4",
  },
  {
    type: "image",
    eyebrow: "LEVEL UP YOUR EXPERIENCE",
    title: "Entertainment\nWithout Limits.",
    description:
      "Discover gaming consoles, speakers and entertainment technology for every home.",
    category: "GAMING & AUDIO",
    image:
      "https://images.unsplash.com/photo-1592840496694-26d035b52b48?auto=format&fit=crop&w=2000&q=90",
  },
  {
    type: "image",
    eyebrow: "BRING YOUR HOME TO LIFE",
    title: "Experience More.\nSpend Less.",
    description:
      "Explore televisions and electronics that bring more convenience and enjoyment to your home.",
    category: "HOME ELECTRONICS",
      video: "/videos/offer-14.mp4",
  },
  {
    type: "video",
    eyebrow: "DON'T MISS OUR DEALS",
    title: "More Value.\nBetter Deals.",
    description:
      "Find affordable brand-new and home-used electronics for your everyday needs.",
    category: "LATEST PROMOTIONS",
    video: "/videos/offer-11.mp4",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, []);

  const next = () =>
    setCurrent((prev) => (prev + 1) % slides.length);

  const previous = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  const slide = slides[current];

  return (
    <section className="hero">

      {slides.map((item, index) => (
        <div
          key={item.category}
          className={`hero-background ${index === current ? "visible" : ""}`}
        >
          {item.type === "video" ? (
            <video
              className="hero-background-media"
              src={item.video}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
            />
          ) : (
            <div
              className="hero-background-image"
              style={{ backgroundImage: `url("${item.image}")` }}
            />
          )}
        </div>
      ))}

      <div className="hero-overlay" />

      <div className="container hero-content" key={current}>
        <div className="hero-copy">

          <div className="eyebrow">
            <span className="eyebrow-line" />
            {slide.eyebrow}
          </div>

          <h1>
            {slide.title.split("\n").map((line, index) => (
              <span key={index}>
                {line}
                <br />
              </span>
            ))}
          </h1>

          <p>{slide.description}</p>

          <div className="hero-actions">
            <a href="/products" className="button-primary">
              Explore Products <ArrowUpRight size={18} />
            </a>

            <a href="https://wa.me/233545810477" className="button-outline">
              Talk to Us
            </a>
          </div>

          <div className="hero-category">
            <span>
              {String(current + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>

            <div className="hero-progress">
              {slides.map((item, index) => (
                <button
                  key={item.category}
                  onClick={() => setCurrent(index)}
                  className={current === index ? "selected" : ""}
                  aria-label={`Show ${item.category}`}
                />
              ))}
            </div>

            <strong>{slide.category}</strong>
          </div>
        </div>

        <div className="hero-controls">
          <button onClick={previous} aria-label="Previous slide">
            <ArrowLeft />
          </button>

          <button onClick={next} aria-label="Next slide">
            <ArrowRight />
          </button>
        </div>
      </div>

      <div className="hero-bottom">
        <span>KWASHIEMAN, ACCRA · GHANA</span>
        <span>TRUTH WILL ALWAYS DEFEAT THE LIES.</span>
      </div>

    </section>
  );
}
