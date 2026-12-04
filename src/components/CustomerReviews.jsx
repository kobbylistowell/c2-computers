
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    id: 1,
    name: "Michael A.",
    rating: 5,
    comment:
      "Great experience shopping at C2 Computers. Their prices are affordable, and I really appreciate the friendly customer service.",
    product: "Customer experience",
  },
  {
    id: 2,
    name: "Sandra K.",
    rating: 5,
    comment:
      "I got exactly what I was looking for. The team was helpful, patient and made the whole buying process easy.",
    product: "Customer experience",
  },
  {
    id: 3,
    name: "Daniel O.",
    rating: 5,
    comment:
      "One of the places to check out if you're looking for quality gadgets at reasonable prices. Highly recommended!",
    product: "Customer experience",
  },
  {
    id: 4,
    name: "Esther B.",
    rating: 4,
    comment:
      "I had a good experience purchasing my phone. The service was welcoming, and I was happy with my purchase.",
    product: "Smartphone purchase",
  },
  {
    id: 5,
    name: "Richard T.",
    rating: 5,
    comment:
      "Good customer service and a nice variety of electronics. I'll definitely consider C2 Computers again.",
    product: "Customer experience",
  },
  {
    id: 6,
    name: "Priscilla N.",
    rating: 5,
    comment:
      "Affordable products and helpful staff. I appreciate the attention they give customers.",
    product: "Customer experience",
  },
];

function CustomerReviews() {
  return (
    <section className="reviews-section section">
      <div className="container">
        <div className="reviews-heading">
          <div>
            <span className="section-label">CUSTOMER EXPERIENCES</span>
            <h2>
              What our customers <span>say about us.</span>
            </h2>
            <p>
              We value every customer. Discover the experiences that make
              shopping with C2 Computers special.
            </p>
          </div>
        </div>

        <div className="reviews-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.id}>
              <Quote className="review-quote-icon" size={30} />

              <div className="review-stars">
                {Array.from({ length: review.rating }, (_, index) => (
                  <Star
                    key={index}
                    size={16}
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="review-comment">
                "{review.comment}"
              </p>

              <div className="review-customer">
                <div className="review-avatar">
                  {review.name.charAt(0)}
                </div>

                <div>
                  <h3>{review.name}</h3>
                  <span>{review.product}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default CustomerReviews;
