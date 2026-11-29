
import { Link } from "react-router-dom";
import {
  Heart,
  Sparkles,
  Gem,
  Leaf,
  ArrowRight
} from "lucide-react";
import "../App.css";

function About() {
  return (
    <main className="about-page">

      <section className="about-hero" id="story">
        <span>THE STORY BEHIND LUXELANE</span>

        <h1>
          Fashion That Feels
          <br />
          <span>Like You.</span>
        </h1>

        <p>
          Discover a world of timeless style, modern
          fashion and everyday elegance.
        </p>

        <Link to="/shop" className="about-btn">
          Explore Collection <ArrowRight size={17} />
        </Link>
      </section>

      <section className="about-story">
        <div className="about-story-content">
          <span>OUR STORY</span>
          <h2>Style is more than what you wear.</h2>

          <p>
            LuxeLane is a fashion and lifestyle concept
            created for people who love expressing
            themselves through their personal style.
          </p>

          <p>
            From everyday essentials to elegant outfits,
            our collection celebrates confidence,
            individuality and modern fashion.
          </p>
        </div>

        <div className="about-story-image">
          <img
            src="/images/01-fall-collection.png"
            alt="LuxeLane fashion collection"
          />
        </div>
      </section>

      <section className="about-mission">
        <span>OUR PHILOSOPHY</span>
        <h2>Fashion for Every Moment</h2>

        <p>
          We believe great style should feel effortless.
          Our concept brings together versatile looks,
          beautiful details and inspiration for every
          occasion.
        </p>
      </section>

      <section className="about-values" id="values">
        <div className="about-section-heading">
          <span>WHAT DEFINES US</span>
          <h2>The LuxeLane Difference</h2>
        </div>

        <div className="about-values-grid">

          <div className="about-value-card">
            <Heart size={35} />
            <h3>Personal Style</h3>
            <p>
              Celebrate your individuality with styles
              that reflect who you are.
            </p>
          </div>

          <div className="about-value-card">
            <Gem size={35} />
            <h3>Timeless Elegance</h3>
            <p>
              Discover elegant designs and versatile
              fashion inspiration.
            </p>
          </div>

          <div className="about-value-card">
            <Sparkles size={35} />
            <h3>Everyday Confidence</h3>
            <p>
              Feel confident and comfortable in
              your everyday looks.
            </p>
          </div>

          <div className="about-value-card">
            <Leaf size={35} />
            <h3>Thoughtful Fashion</h3>
            <p>
              Explore a wardrobe concept focused on
              versatile and wearable styles.
            </p>
          </div>

        </div>
      </section>

      <section className="about-cta">
        <h2>Find Your Own Style</h2>
        <p>Explore the latest looks from LuxeLane.</p>

        <Link to="/shop" className="about-btn">
          Shop Collection <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default About;
