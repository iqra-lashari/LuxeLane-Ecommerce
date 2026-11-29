
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Palette,
  Monitor,
  Megaphone,
  Users,
  Lightbulb,
  ArrowRight,
  Sparkles
} from "lucide-react";
import "../App.css";

function Careers() {
  return (
    <main className="careers-page">

      {/* HERO SECTION */}
      <section className="careers-hero">
        <div className="careers-hero-content">

          <span>GROW WITH LUXELANE</span>

          <h1>
            Build Your Future
            <br />
            <span>With Creativity.</span>
          </h1>

          <p>
            Fashion is more than clothing. It is creativity,
            ideas and self-expression. Discover the world
            of LuxeLane and the possibilities it represents.
          </p>

          <Link to="/about" className="careers-btn">
            Discover Our Story <ArrowRight size={17} />
          </Link>

        </div>

        <div className="careers-hero-icon">
          <BriefcaseBusiness size={105} strokeWidth={1} />
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="careers-intro">

        <span>THE LUXELANE CULTURE</span>

        <h2>
          Creativity Starts With
          <br />
          Great Ideas.
        </h2>

        <p>
          At LuxeLane, we celebrate creativity,
          individuality and fresh perspectives.
          Our fashion concept is inspired by the
          people who bring new ideas and unique
          styles into the world.
        </p>

      </section>

      {/* WHY LUXELANE */}
      <section className="careers-culture">

        <div className="careers-section-heading">
          <span>WHAT INSPIRES US</span>
          <h2>A Culture of Possibilities</h2>
        </div>

        <div className="careers-culture-grid">

          <div className="careers-culture-card">
            <div className="careers-card-icon">
              <Lightbulb size={34} />
            </div>

            <h3>Creative Thinking</h3>

            <p>
              We celebrate fresh ideas, imagination
              and creative approaches to fashion.
            </p>
          </div>

          <div className="careers-culture-card">
            <div className="careers-card-icon">
              <Users size={34} />
            </div>

            <h3>Collaboration</h3>

            <p>
              Great ideas grow through sharing
              perspectives and working together.
            </p>
          </div>

          <div className="careers-culture-card">
            <div className="careers-card-icon">
              <Sparkles size={34} />
            </div>

            <h3>Innovation</h3>

            <p>
              We embrace new inspiration and
              evolving trends in modern fashion.
            </p>
          </div>

        </div>
      </section>

      {/* CAREER AREAS */}
      <section className="careers-areas">

        <div className="careers-section-heading">
          <span>EXPLORE THE POSSIBILITIES</span>
          <h2>Creative Career Areas</h2>

          <p>
            Explore the different creative fields
            connected to the fashion industry.
          </p>
        </div>

        <div className="careers-areas-grid">

          <div className="careers-area-card">
            <Palette size={32} />
            <h3>Fashion & Design</h3>
            <p>
              Style inspiration, visual concepts
              and creative fashion direction.
            </p>
          </div>

          <div className="careers-area-card">
            <Monitor size={32} />
            <h3>Technology</h3>
            <p>
              Digital experiences, e-commerce
              and modern online shopping.
            </p>
          </div>

          <div className="careers-area-card">
            <Megaphone size={32} />
            <h3>Marketing</h3>
            <p>
              Brand storytelling, content creation
              and fashion communication.
            </p>
          </div>

          <div className="careers-area-card">
            <BriefcaseBusiness size={32} />
            <h3>Business & Strategy</h3>
            <p>
              Business ideas, customer experiences
              and creative planning.
            </p>
          </div>

        </div>
      </section>

      {/* FINAL CTA */}
      <section className="careers-cta">

        <span>YOUR JOURNEY STARTS WITH INSPIRATION</span>

        <h2>
          Dream Big.
          <br />
          Create Your Own Style.
        </h2>

        <p>
          Explore the LuxeLane collection and
          discover what inspires you.
        </p>

        <Link to="/shop" className="careers-btn">
          Explore Collection <ArrowRight size={17} />
        </Link>

      </section>

    </main>
  );
}

export default Careers;
