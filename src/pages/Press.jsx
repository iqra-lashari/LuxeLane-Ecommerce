
import { Link } from "react-router-dom";
import {
  Newspaper,
  Camera,
  Sparkles,
  Megaphone,
  ArrowRight,
  Mail,
  Star
} from "lucide-react";
import "../App.css";

const pressHighlights = [
  {
    icon: Sparkles,
    title: "Our Brand",
    text: "A modern fashion and lifestyle concept inspired by individuality and timeless style."
  },
  {
    icon: Camera,
    title: "Visual Stories",
    text: "Fashion campaigns, collection photography and creative visual inspiration."
  },
  {
    icon: Megaphone,
    title: "Brand Updates",
    text: "Discover collection highlights, fashion inspiration and the latest LuxeLane updates."
  }
];

const pressImages = [
  {
    image: "/images/01-fall-collection.png",
    title: "The Fall Collection"
  },
  {
    image: "/images/03-elegant-tops.png",
    title: "Everyday Elegance"
  },
  {
    image: "/images/05-chic-outerwear.png",
    title: "Modern Outerwear"
  }
];

function Press() {
  return (
    <main className="press-page">

      {/* HERO */}
      <section className="press-hero">
        <div className="press-hero-content">
          <span>THE LUXELANE EDIT</span>

          <h1>
            Stories Worth
            <br />
            <span>Sharing.</span>
          </h1>

          <p>
            Explore the world of LuxeLane through
            fashion stories, creative campaigns
            and collection highlights.
          </p>

          <Link to="/shop" className="press-btn">
            Explore Collection <ArrowRight size={17} />
          </Link>
        </div>

        <div className="press-hero-icon">
          <Newspaper size={105} strokeWidth={1} />
        </div>
      </section>

      {/* INTRO */}
      <section className="press-intro">
        <span>ABOUT LUXELANE</span>

        <h2>Fashion. Creativity. Individuality.</h2>

        <p>
          LuxeLane is a fashion and lifestyle concept
          celebrating personal expression through
          modern clothing, timeless inspiration
          and everyday elegance.
        </p>
      </section>

      {/* HIGHLIGHTS */}
      <section className="press-highlights">
        <div className="press-heading">
          <span>DISCOVER OUR WORLD</span>
          <h2>Inside LuxeLane</h2>
        </div>

        <div className="press-highlights-grid">
          {pressHighlights.map((item) => {
            const Icon = item.icon;

            return (
              <div className="press-highlight-card" key={item.title}>
                <Icon size={36} />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* CAMPAIGN GALLERY */}
      <section className="press-gallery">
        <div className="press-heading">
          <span>THE VISUAL COLLECTION</span>
          <h2>Campaign Highlights</h2>
          <p>
            A glimpse into our fashion collections
            and creative direction.
          </p>
        </div>

        <div className="press-gallery-grid">
          {pressImages.map((item) => (
            <div className="press-gallery-card" key={item.title}>
              <img src={item.image} alt={item.title} />
              <h3>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* MEDIA SECTION */}
      <section className="press-media">
        <div className="press-media-icon">
          <Mail size={38} />
        </div>

        <span>MEDIA & ENQUIRIES</span>

        <h2>Let's Start a Conversation.</h2>

        <p>
          Have a question about LuxeLane or want
          to learn more about our brand?
          We'd love to hear from you.
        </p>

        <Link to="/#contact" className="press-btn">
          Contact LuxeLane <ArrowRight size={17} />
        </Link>
      </section>

      {/* BOTTOM */}
      <section className="press-bottom">
        <Star size={24} />
        <h2>Discover More. Get Inspired.</h2>

        <Link to="/blog">
          Read Our Blog →
        </Link>
      </section>

    </main>
  );
}

export default Press;
