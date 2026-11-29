
import { Link } from "react-router-dom";
import {
  Leaf,
  Recycle,
  Heart,
  Shirt,
  Sparkles,
  ArrowRight
} from "lucide-react";
import "../App.css";

function Sustainability() {
  return (
    <main className="sustainability-page">

      {/* HERO SECTION */}
      <section className="sustainability-hero">
        <div className="sustainability-hero-content">
          <span>FASHION WITH A PURPOSE</span>

          <h1>
            Style Today,
            <br />
            <span>Care for Tomorrow.</span>
          </h1>

          <p>
            Discover a thoughtful approach to fashion
            that celebrates timeless style, mindful choices
            and a better fashion future.
          </p>

          <Link to="/shop" className="sustainability-btn">
            Explore Collection <ArrowRight size={17} />
          </Link>
        </div>

        <div className="sustainability-hero-icon">
          <Leaf size={110} strokeWidth={1} />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sustainability-intro">
        <span>OUR APPROACH</span>

        <h2>
          Fashion Can Be Beautiful
          <br />
          and Thoughtful.
        </h2>

        <p>
          At LuxeLane, we believe fashion is about more
          than following trends. It is about making
          thoughtful wardrobe choices, appreciating
          quality and finding styles that remain relevant
          beyond a single season.
        </p>
      </section>

      {/* SUSTAINABILITY VALUES */}
      <section className="sustainability-values">

        <div className="sustainability-heading">
          <span>OUR FASHION PHILOSOPHY</span>
          <h2>Small Choices, Meaningful Ideas</h2>
        </div>

        <div className="sustainability-grid">

          <div className="sustainability-card">
            <div className="sustainability-card-icon">
              <Shirt size={35} />
            </div>

            <h3>Timeless Fashion</h3>

            <p>
              Explore versatile styles that can be worn
              across different occasions and seasons.
            </p>
          </div>

          <div className="sustainability-card">
            <div className="sustainability-card-icon">
              <Heart size={35} />
            </div>

            <h3>Thoughtful Choices</h3>

            <p>
              Encourage mindful shopping by choosing
              pieces that suit your personal style.
            </p>
          </div>

          <div className="sustainability-card">
            <div className="sustainability-card-icon">
              <Recycle size={35} />
            </div>

            <h3>Reuse & Reimagine</h3>

            <p>
              Give your wardrobe new life by restyling,
              reusing and creatively combining outfits.
            </p>
          </div>

          <div className="sustainability-card">
            <div className="sustainability-card-icon">
              <Sparkles size={35} />
            </div>

            <h3>Quality & Care</h3>

            <p>
              Appreciate clothing quality and take
              proper care of your favourite pieces.
            </p>
          </div>

        </div>
      </section>

      {/* FASHION MESSAGE */}
      <section className="sustainability-message">

        <div className="sustainability-message-icon">
          <Leaf size={55} strokeWidth={1.2} />
        </div>

        <span>A MORE THOUGHTFUL WARDROBE</span>

        <h2>
          Buy What You Love.
          <br />
          Wear It With Confidence.
        </h2>

        <p>
          Build a wardrobe around your personality,
          choose pieces you truly enjoy and make
          the most of every outfit.
        </p>

      </section>

      {/* CTA */}
      <section className="sustainability-cta">

        <h2>Make Every Outfit Your Own.</h2>

        <p>
          Discover styles that express your individuality.
        </p>

        <Link to="/shop" className="sustainability-btn">
          Shop LuxeLane <ArrowRight size={17} />
        </Link>

      </section>

    </main>
  );
}

export default Sustainability;
