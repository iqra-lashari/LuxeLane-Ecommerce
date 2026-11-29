
import { Link } from "react-router-dom";
import {
  BookOpen,
  CalendarDays,
  Clock3,
  ArrowRight,
  Sparkles
} from "lucide-react";
import "../App.css";

const blogPosts = [
  {
    id: "wardrobe-essentials",
    category: "STYLE GUIDE",
    date: "November 2026",
    readTime: "4 min read",
    title: "How to Build a Versatile Wardrobe",
    excerpt:
      "Discover simple wardrobe essentials that make everyday outfit planning easier and more stylish.",
    image: "/images/01-fall-collection.png",
    paragraphs: [
      "Building a versatile wardrobe starts with understanding your personal style. Instead of filling your closet with pieces you rarely wear, focus on clothing that works well together and suits your everyday routine.",
      "Start with timeless essentials such as comfortable tops, classic trousers, versatile dresses and a well-fitted jacket. Neutral colours can make outfit combinations easier, while a few statement pieces bring personality to your look.",
      "Think about how each new item works with the clothes you already own. Choosing versatile pieces helps you create more outfit combinations without making your wardrobe unnecessarily complicated.",
      "The best wardrobe is one that reflects your individuality, feels comfortable and makes getting dressed an enjoyable experience."
    ]
  },
  {
    id: "everyday-fashion",
    category: "FASHION TIPS",
    date: "November 2026",
    readTime: "3 min read",
    title: "Simple Ways to Elevate Everyday Outfits",
    excerpt:
      "Learn how small styling details can make your everyday outfits feel more polished and personal.",
    image: "/images/03-elegant-tops.png",
    paragraphs: [
      "Everyday fashion does not need to be complicated. A simple outfit can look polished when the fit, colours and styling details work together.",
      "Begin with comfortable clothing that fits well. A classic top paired with trousers or jeans creates an easy foundation. You can then add a jacket, belt or carefully chosen accessory to complete the look.",
      "Pay attention to colour combinations. Coordinating similar tones can create a clean appearance, while a contrasting accessory can add a little character.",
      "Most importantly, wear outfits that make you feel comfortable and confident. Personal style is about expressing yourself rather than following every trend."
    ]
  },
  {
    id: "seasonal-layers",
    category: "SEASONAL STYLE",
    date: "November 2026",
    readTime: "5 min read",
    title: "The Art of Styling Seasonal Layers",
    excerpt:
      "Explore practical layering ideas, textures and colour combinations for a more interesting seasonal wardrobe.",
    image: "/images/05-chic-outerwear.png",
    paragraphs: [
      "Layering is a simple way to make seasonal outfits more interesting. It allows you to combine different clothing pieces while creating depth and variety in your overall look.",
      "Start with a comfortable base layer, such as a basic top or lightweight shirt. Add a cardigan, blazer or jacket depending on the weather and the occasion.",
      "Mixing textures can make an outfit feel more complete. For example, combining a smooth shirt with a textured jacket creates visual interest without needing too many accessories.",
      "Choose colours that complement one another and keep the proportions balanced. With a little experimentation, layering can become one of the most enjoyable parts of personal styling."
    ]
  }
];

function Blog() {
  return (
    <main className="blog-page">

      {/* HERO */}
      <section className="blog-hero">
        <div className="blog-hero-content">
          <span>THE LUXELANE JOURNAL</span>

          <h1>
            Style Stories &
            <br />
            <span>Fresh Inspiration.</span>
          </h1>

          <p>
            Discover fashion tips, styling ideas
            and inspiration to make every outfit
            feel like your own.
          </p>

          <a href="#latest-articles" className="blog-btn">
            Explore Articles <ArrowRight size={17} />
          </a>
        </div>

        <div className="blog-hero-icon">
          <BookOpen size={105} strokeWidth={1} />
        </div>
      </section>

      {/* INTRO */}
      <section className="blog-intro">
        <span>WELCOME TO OUR JOURNAL</span>

        <h2>A Little Inspiration Goes a Long Way.</h2>

        <p>
          From everyday outfit ideas to seasonal
          styling inspiration, explore articles
          designed to help you express your personal style.
        </p>
      </section>

      {/* ARTICLE CARDS */}
      <section className="blog-articles" id="latest-articles">

        <div className="blog-heading">
          <span>READ & GET INSPIRED</span>
          <h2>Latest Stories</h2>
        </div>

        <div className="blog-grid">

          {blogPosts.map((post) => (
            <article className="blog-card" key={post.id}>

              <Link
                to={`/blog#${post.id}`}
                className="blog-image-link"
              >
                <img src={post.image} alt={post.title} />
              </Link>

              <div className="blog-card-content">

                <span className="blog-category">
                  {post.category}
                </span>

                <h3>{post.title}</h3>

                <p>{post.excerpt}</p>

                <div className="blog-meta">
                  <span>
                    <CalendarDays size={14} />
                    {post.date}
                  </span>

                  <span>
                    <Clock3 size={14} />
                    {post.readTime}
                  </span>
                </div>

                <a
                  href={`#${post.id}`}
                  className="blog-read-link"
                >
                  Read Article <ArrowRight size={16} />
                </a>

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* FULL ARTICLES */}
      <section className="blog-full-articles">

        <div className="blog-heading">
          <span>THE STYLE JOURNAL</span>
          <h2>Explore Our Stories</h2>
        </div>

        {blogPosts.map((post) => (
          <article
            className="blog-full-article"
            id={post.id}
            key={post.id}
          >
            <span className="blog-category">
              {post.category}
            </span>

            <h2>{post.title}</h2>

            <div className="blog-meta">
              <span>
                <CalendarDays size={14} />
                {post.date}
              </span>

              <span>
                <Clock3 size={14} />
                {post.readTime}
              </span>
            </div>

            {post.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <Link to="/shop" className="blog-shop-link">
              Explore Collection <ArrowRight size={16} />
            </Link>
          </article>
        ))}

      </section>

      {/* CTA */}
      <section className="blog-cta">
        <Sparkles size={34} />

        <h2>Find Inspiration in Every Look.</h2>

        <p>
          Discover the latest styles and create
          outfits that express your personality.
        </p>

        <Link to="/shop" className="blog-btn">
          Shop Collection <ArrowRight size={17} />
        </Link>
      </section>

    </main>
  );
}

export default Blog;
