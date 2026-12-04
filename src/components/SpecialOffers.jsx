
import { useEffect, useRef, useState } from "react";
import {
  Music2,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const videos = [
  {
    id: 1,
    title: "Special Laptop Offers",
    description: "Explore our affordable laptop deals.",
    src: "/videos/offer-1.mp4",
  },
  {
    id: 2,
    title: "Smartphone Deals",
    description: "Discover our latest phone offers.",
    src: "/videos/offer-2.mp4",
  },
  {
    id: 3,
    title: "Amazing Gadgets",
    description: "Quality gadgets at affordable prices.",
    src: "/videos/offer-3.mp4",
  },
  {
    id: 4,
    title: "Latest Deals",
    description: "Check out our latest promotions.",
    src: "/videos/offer-4s.mp4",
  },
  {
    id: 5,
    title: "Computer Offers",
    description: "Find great deals on computers.",
    src: "/videos/offer-5.mp4",
  },
  {
    id: 6,
    title: "Phone Promotions",
    description: "Explore our phone collections.",
    src: "/videos/offer-6.mp4",
  },
  {
    id: 7,
    title: "Gaming Deals",
    description: "Discover exciting gaming offers.",
    src: "/videos/offer-7.mp4",
  },
  {
    id: 8,
    title: "Accessories",
    description: "Get quality accessories at great prices.",
    src: "/videos/offer-8.mp4",
  },
  {
    id: 9,
    title: "Special Promotions",
    description: "Don't miss our amazing offers.",
    src: "/videos/offer-9.mp4",
  },
  {
    id: 10,
    title: "More Amazing Deals",
    description: "Visit C2 Computers for affordable gadgets.",
    src: "/videos/offer-10.mp4",
  },
];

function SpecialOffers() {
  const sliderRef = useRef(null);
  const [playingVideo, setPlayingVideo] = useState(false);
  const [hovering, setHovering] = useState(false);

  const scrollVideos = (direction) => {
    const slider = sliderRef.current;
    if (!slider) return;

    const card = slider.querySelector(".video-card");
    const gap = 22;
    const distance = card ? card.offsetWidth + gap : 300;

    slider.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (playingVideo || hovering) return;

    const interval = setInterval(() => {
      const slider = sliderRef.current;
      if (!slider) return;

      const maxScroll = slider.scrollWidth - slider.clientWidth;

      if (slider.scrollLeft >= maxScroll - 5) {
        slider.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      } else {
        const card = slider.querySelector(".video-card");
        const distance = card ? card.offsetWidth + 22 : 300;

        slider.scrollBy({
          left: distance,
          behavior: "smooth",
        });
      }
    }, 4500);

    return () => clearInterval(interval);
  }, [playingVideo, hovering]);

  return (
    <section className="offers-section section">
      <div className="container">
        <div className="section-heading offers-heading">
          <div>
            <span className="section-label">
              C2 COMPUTERS PROMOTIONS
            </span>

            <h2>
              Special <span>Offers & Deals</span>
            </h2>

            <p>
              Discover our latest products, exciting offers and
              affordable deals. Quality gadgets at prices you'll love.
            </p>
          </div>

          <a
            href="https://www.tiktok.com/"
            target="_blank"
            rel="noreferrer"
            className="button-outline"
          >
            <Music2 size={18} />
            Follow on TikTok
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div
          className="video-carousel-wrapper"
          onMouseEnter={() => setHovering(true)}
          onMouseLeave={() => setHovering(false)}
        >
          <button
            className="video-nav video-nav-left"
            onClick={() => scrollVideos(-1)}
            aria-label="Previous videos"
          >
            <ChevronLeft size={22} />
          </button>

          <div className="video-grid" ref={sliderRef}>
            {videos.map((video) => (
              <article className="video-card" key={video.id}>
                <div className="offer-video-wrapper">
                  <video
                    className="offer-video"
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setPlayingVideo(true)}
                    onPause={() => setPlayingVideo(false)}
                    onEnded={() => setPlayingVideo(false)}
                  >
                    <source src={video.src} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>

                <div className="video-caption">
                  <div>
                    <h3>{video.title}</h3>
                    <p>{video.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <button
            className="video-nav video-nav-right"
            onClick={() => scrollVideos(1)}
            aria-label="Next videos"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <p className="video-note">
          Follow C2 Computers on TikTok for new product videos,
          exclusive promotions and amazing deals.
        </p>
      </div>
    </section>
  );
}

export default SpecialOffers;
