import { useState } from "react";
import { Plus, Minus, MessageCircle } from "lucide-react";

const faqs = [
  {
    question: "What products does C2 Computers sell?",
    answer:
      "We offer a variety of electronics, including laptops, smartphones, tablets, gaming consoles, televisions, speakers and accessories. Contact us to enquire about a particular product.",
  },
  {
    question: "Do you sell brand-new and home-used products?",
    answer:
      "Yes. C2 Computers offers both brand-new and home-used products to suit different customer needs and budgets. You can enquire about the condition of a specific product before purchasing.",
  },
  {
    question: "How can I find out the price of a product?",
    answer:
      "Send us a WhatsApp message or call the shop with the product you're interested in. Our team can help you with the available price information.",
  },
  {
    question: "How do I know if a product is available?",
    answer:
      "Product availability can change. Contact C2 Computers directly on WhatsApp or by phone to confirm whether the product you want is currently available.",
  },
  {
    question: "Where is C2 Computers located?",
    answer:
      "Our physical shop is located at Kwashieman, Accra, Ghana. You can contact us for assistance with finding the shop.",
  },
  {
    question: "Can I contact C2 Computers before visiting?",
    answer:
      "Absolutely. You can call us on 054 581 0477 or send us a WhatsApp message to ask questions about products before visiting the shop.",
  },
  {
    question: "How can I get the latest offers and promotions?",
    answer:
      "Check the Special Offers section on our website and follow C2 Computers on TikTok for promotional videos, product highlights and updates.",
  },
  {
    question: "Can I request information about a particular gadget?",
    answer:
      "Yes. Send us the name or a picture of the gadget you're interested in through WhatsApp, and our team can assist with your enquiry.",
  },
];

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section section">
      <div className="container faq-container">
        <div className="faq-heading">
          <span className="section-label">GOT QUESTIONS?</span>
          <h2>
            Frequently Asked <span>Questions.</span>
          </h2>
          <p>
            Find answers to some common questions about C2 Computers,
            our products and how to reach us.
          </p>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
              key={index}
            >
              <button
                className="faq-question"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span>{faq.question}</span>

                <span className="faq-toggle">
                  {activeIndex === index ? (
                    <Minus size={18} />
                  ) : (
                    <Plus size={18} />
                  )}
                </span>
              </button>

              <div
                className={`faq-answer ${
                  activeIndex === index ? "show" : ""
                }`}
              >
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="faq-contact">
          <div className="faq-contact-text">
            <h3>Still have questions?</h3>
            <p>We're happy to help. Get in touch with our team.</p>
          </div>

          <a
            href="https://wa.me/233545810477"
            target="_blank"
            rel="noreferrer"
            className="faq-contact-button"
          >
            <MessageCircle size={18} />
            Chat with us
          </a>
        </div>
      </div>
    </section>
  );
}

export default FAQ;