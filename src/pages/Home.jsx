
import { useCart } from "../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

import {
  Truck,
  RefreshCw,
  Crown,
  Sparkles,
  Search,
  Heart,
  UserRound,
  ShoppingBag,
  ChevronDown,
  Shirt,
  PanelsTopLeft,
  Footprints,
  Baby,
  Gem,
  Tag,
  ShieldCheck,
  Headset,
  Mail,
Flower2,
Music2,
Phone,
MapPin,
Clock,
Camera,
Users,
CirclePlay,
Menu,
X,
} from "lucide-react";

import "../App.css";

// HERO SLIDER IMAGES
const heroImages = [
  "/images/hero-banner.png",
  "/images/hero-banner-2.png",
  "/images/hero-banner-3.png",
  "/images/hero-banner-4.png",
];

// CATEGORY ITEMS
const categoryItems = [
  { name: "Dresses", Icon: Shirt, link: "#dresses" },
  { name: "Tops", Icon: Shirt, link: "#tops" },
  { name: "Pants", Icon: PanelsTopLeft, link: "#pants" },
  { name: "Jackets", Icon: Shirt, link: "#jackets" },
  { name: "Bags", Icon: ShoppingBag, link: "#bags" },
  { name: "Shoes", Icon: Footprints, link: "#shoes" },
  { name: "Men", Icon: Shirt, link: "#men" },
  { name: "Kids", Icon: Baby, link: "#kids" },
  { name: "Accessories", Icon: Gem, link: "#accessories" },
  { name: "Sale", Icon: Tag, link: "#sale" },
];


function Home() {
  const navigate = useNavigate();
const [navbarSearch, setNavbarSearch] = useState("");
const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
const [openDropdown, setOpenDropdown] = useState(null);
const { isAuthenticated } = useAuth();

const toggleDropdown = (menu) => {
  setOpenDropdown((current) =>
    current === menu ? null : menu
  );
};
    const {
  cartCount,
  wishlistItems,
  addToCart,
  toggleWishlist
} = useCart();
const [homeCartNotice, setHomeCartNotice] = useState("");
const handleHomeAddToCart = (product) => {
  addToCart(product);

  setHomeCartNotice(`${product.name} added to your cart!`);

  setTimeout(() => {
    setHomeCartNotice("");
  }, 2500);
};
    const [newsletterEmail, setNewsletterEmail] = useState("");
const [newsletterMessage, setNewsletterMessage] = useState("");
const handleNewsletterSubmit = (e) => {
  e.preventDefault();

  if (!newsletterEmail.trim()) {
    setNewsletterMessage("Please enter your email address.");
    return;
  }

  setNewsletterMessage(
    "Thank you for joining the LuxeLane Club! ❤️"
  );

  setNewsletterEmail("");
};
 
const [currentSlide, setCurrentSlide] = useState(0);
const [showAllProducts, setShowAllProducts] = useState(false);

const [homeProducts, setHomeProducts] = useState([]);
const [productsLoading, setProductsLoading] = useState(true);
const [productsError, setProductsError] = useState("");

useEffect(() => {
  const controller = new AbortController();

  const fetchHomeProducts = async () => {
    try {
      setProductsLoading(true);
      setProductsError("");

      const response = await fetch(
        "http://localhost:5000/api/products",
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();

      if (!data.success || !Array.isArray(data.products)) {
        throw new Error("Invalid products response");
      }

      const updatedProducts = data.products.map((product) => {
        const price = Number(product.price);

        return {
          ...product,
          price,
          oldPrice: Number((price * 1.25).toFixed(2)),
          discount: "20%",
          rating: 4.8,
          reviews: 120,
        };
      });

      if (!controller.signal.aborted) {
        setHomeProducts(updatedProducts);
      }

    } catch (error) {
      if (error.name !== "AbortError") {
        setProductsError("Unable to load products.");
        console.error(error);
      }
    } finally {
      if (!controller.signal.aborted) {
        setProductsLoading(false);
      }
    }
  };

  fetchHomeProducts();

  return () => controller.abort();
}, []);

const visibleProducts = showAllProducts
  ? homeProducts
  : homeProducts.slice(0, 5);

 
  // CONTACT SECTION SCROLL
  useEffect(() => {
    if (window.location.hash === "#contact") {
      const scrollTimer = setTimeout(() => {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);

      return () => clearTimeout(scrollTimer);
    }
  }, []);

  // HERO SLIDER
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((previous) =>
        (previous + 1) % heroImages.length
      );
    }, 4000);

    return () => clearInterval(timer);
  }, []);


  return (
    <div className="luxelane-page">

      {/* SECTION 1 - ANNOUNCEMENT BAR */}

 
<div className="announcement-viewport">
  <div className="announcement-track">

    <div className="announcement-group">
      <div className="announcement-item">
        <Truck size={17} strokeWidth={1.8} />
        <span>Free Shipping on Orders Over $99</span>
      </div>

      <div className="announcement-item">
        <RefreshCw size={17} strokeWidth={1.8} />
        <span>Easy Returns Within 30 Days</span>
      </div>

      <div className="announcement-item">
        <Crown size={17} strokeWidth={1.8} />
        <span>Exclusive Member Perks</span>
      </div>

      <div className="announcement-item">
        <Sparkles size={17} strokeWidth={1.8} />
        <span>New Arrivals Weekly</span>
      </div>
    </div>

    <div className="announcement-group" aria-hidden="true">
      <div className="announcement-item">
        <Truck size={17} strokeWidth={1.8} />
        <span>Free Shipping on Orders Over $99</span>
      </div>

      <div className="announcement-item">
        <RefreshCw size={17} strokeWidth={1.8} />
        <span>Easy Returns Within 30 Days</span>
      </div>

      <div className="announcement-item">
        <Crown size={17} strokeWidth={1.8} />
        <span>Exclusive Member Perks</span>
      </div>

      <div className="announcement-item">
        <Sparkles size={17} strokeWidth={1.8} />
        <span>New Arrivals Weekly</span>
      </div>
    </div>

  </div>
</div>

      {/* SECTION 2 - NAVBAR */}

<header className="luxelane-navbar">
  <div className="navbar-inner">

    {/* LOGO */}
    <a href="#home" className="navbar-logo">
      <span className="navbar-logo-name">LuxeLane</span>
      <span className="navbar-logo-tagline">
        FASHION & LIFESTYLE
      </span>
    </a>

    {/* MOBILE MENU BUTTON */}
    <button
      type="button"
      className="mobile-menu-toggle"
      onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
      aria-expanded={mobileMenuOpen}
    >
      {mobileMenuOpen ? <X size={25} /> : <Menu size={25} />}
    </button>

    {/* NAVIGATION */}
    
<nav
  className={`navbar-links ${mobileMenuOpen ? "mobile-open" : ""}`}
  aria-label="Main navigation"
>

  {/* WOMEN */}
  <div className={`nav-dropdown ${openDropdown === "women" ? "is-open" : ""}`}>
    <button type="button" className="navbar-link nav-dropdown-toggle"
      onClick={() => toggleDropdown("women")}
      aria-expanded={openDropdown === "women"}>
      Women <ChevronDown size={12} />
    </button>

    {openDropdown === "women" && (
      <div className="nav-dropdown-menu">
        <Link to="/shop?category=Women" onClick={() => setOpenDropdown(null)}>All Women</Link>
        <Link to="/shop?category=Dresses" onClick={() => setOpenDropdown(null)}>Dresses</Link>
        <Link to="/shop?category=Tops" onClick={() => setOpenDropdown(null)}>Tops</Link>
        <Link to="/shop?category=Jackets" onClick={() => setOpenDropdown(null)}>Jackets</Link>
      </div>
    )}
  </div>

  {/* MEN */}
  <div className={`nav-dropdown ${openDropdown === "men" ? "is-open" : ""}`}>
    <button type="button" className="navbar-link nav-dropdown-toggle"
      onClick={() => toggleDropdown("men")}
      aria-expanded={openDropdown === "men"}>
      Men <ChevronDown size={12} />
    </button>

    {openDropdown === "men" && (
      <div className="nav-dropdown-menu">
        <Link to="/shop?category=Men" onClick={() => setOpenDropdown(null)}>All Men</Link>
        <Link to="/shop?category=Shirts" onClick={() => setOpenDropdown(null)}>Shirts</Link>
        <Link to="/shop?category=Trousers" onClick={() => setOpenDropdown(null)}>Trousers</Link>
        <Link to="/shop?category=Jackets" onClick={() => setOpenDropdown(null)}>Jackets</Link>
        <Link to="/shop?category=Casual" onClick={() => setOpenDropdown(null)}>Casual Wear</Link>
      </div>
    )}
  </div>

  {/* KIDS */}
  <div className={`nav-dropdown ${openDropdown === "kids" ? "is-open" : ""}`}>
    <button type="button" className="navbar-link nav-dropdown-toggle"
      onClick={() => toggleDropdown("kids")}
      aria-expanded={openDropdown === "kids"}>
      Kids <ChevronDown size={12} />
    </button>

    {openDropdown === "kids" && (
      <div className="nav-dropdown-menu">
        <Link to="/shop?category=Kids" onClick={() => setOpenDropdown(null)}>All Kids</Link>
        <Link to="/shop?category=Boys" onClick={() => setOpenDropdown(null)}>Boys</Link>
        <Link to="/shop?category=Girls" onClick={() => setOpenDropdown(null)}>Girls</Link>
        <Link to="/shop?category=Kids Clothing" onClick={() => setOpenDropdown(null)}>Kids Clothing</Link>
        <Link to="/shop?category=Kids Accessories" onClick={() => setOpenDropdown(null)}>Kids Accessories</Link>
      </div>
    )}
  </div>

  {/* ACCESSORIES */}
  <div className={`nav-dropdown ${openDropdown === "accessories" ? "is-open" : ""}`}>
    <button type="button" className="navbar-link nav-dropdown-toggle"
      onClick={() => toggleDropdown("accessories")}
      aria-expanded={openDropdown === "accessories"}>
      Accessories <ChevronDown size={12} />
    </button>

    {openDropdown === "accessories" && (
      <div className="nav-dropdown-menu">
        <Link to="/shop?category=Accessories" onClick={() => setOpenDropdown(null)}>All Accessories</Link>
        <Link to="/shop?category=Bags" onClick={() => setOpenDropdown(null)}>Bags</Link>
        <Link to="/shop?category=Shoes" onClick={() => setOpenDropdown(null)}>Shoes</Link>
        <Link to="/shop?category=Jewelry" onClick={() => setOpenDropdown(null)}>Jewelry</Link>
        <Link to="/shop?category=Watches" onClick={() => setOpenDropdown(null)}>Watches</Link>
      </div>
    )}
  </div>

  {/* SALE */}
  <Link
    to="/shop?category=Sale"
    className="navbar-link navbar-sale"
    onClick={() => setOpenDropdown(null)}
  >
    Sale
  </Link>

</nav>


    {/* RIGHT SIDE */}
    <div className="navbar-right">

      {/* SEARCH */}
      <div className="navbar-search">
        <Search size={17} strokeWidth={1.8} />
        <input
          type="search"
          placeholder="Search for dresses, jackets, bags..."
          aria-label="Search products"
          value={navbarSearch}
          onChange={(e) => setNavbarSearch(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && navbarSearch.trim()) {
              setMobileMenuOpen(false);
              navigate(
                `/shop?search=${encodeURIComponent(navbarSearch.trim())}`
              );
            }
          }}
        />
      </div>

      {/* WISHLIST */}
      <Link
        to="/wishlist"
        className="navbar-action"
        aria-label="Wishlist"
      >
        <Heart size={20} />
        {wishlistItems.length > 0 && (
          <span className="navbar-cart-count">
            {wishlistItems.length}
          </span>
        )}
      </Link>

      {/* ACCOUNT */}
      <Link
        to={isAuthenticated ? "/profile" : "/login"}
        className="navbar-action"
        aria-label="My account"
      >
        <UserRound size={20} />
      </Link>

      {/* CART */}
      <Link
        to="/cart"
        className="navbar-action navbar-bag"
        aria-label="Shopping bag"
      >
        <ShoppingBag size={21} />
        {cartCount > 0 && (
          <span className="navbar-cart-count">
            {cartCount}
          </span>
        )}
      </Link>

    </div>

  </div>
</header>


      {/* SECTION 3 - HERO BANNER */}

      <section className="luxelane-hero" id="home">

        <div className="hero-slides">
          {heroImages.map((image, index) => (
            <div
              key={image}
              className={`hero-background ${
                currentSlide === index ? "is-active" : ""
              }`}
              style={{ backgroundImage: `url("${image}")` }}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="hero-content">

          <span className="hero-label">NEW COLLECTION</span>

          <h1 className="hero-title">
            Style That
            <br />
            Feels Like <span className="hero-highlight">You ♡</span>
          </h1>

          <p className="hero-description">
            Discover the latest trends in women's fashion,
            <br />
            from everyday looks to special moments.
          </p>

          <a href="#shop" className="hero-shop-btn">
            Shop New Arrivals <span>→</span>
          </a>

        </div>

        <div className="hero-side-text">
          Better
          <br />
          Outfits
          <br />
          Happier
          <br />
          Days ♡
        </div>

        <div className="hero-slider-dots">
          {heroImages.map((image, index) => (
            <button
              key={image}
              type="button"
              className={currentSlide === index ? "active" : ""}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Show slide ${index + 1}`}
            />
          ))}
        </div>

      </section>

      {/* SECTION 4 - CATEGORY ICONS */}

      <section className="category-section">
        <div className="category-list">

          {categoryItems.map((item) => {
            const Icon = item.Icon;

        
return (
  <a
    href={`/shop?category=${encodeURIComponent(item.name)}`}
    className="category-item"
    key={item.name}
  >
    <div className="category-icon">
      <Icon size={31} strokeWidth={1.5} />
    </div>

    <span className="category-name">
      {item.name}
    </span>
  </a>
);

          })}

        </div>
      </section>

      {/* SECTION 5 - TRENDING NOW */}

      
      {/* SECTION 5 - TRENDING NOW */}

      <section className="trending-section" id="shop">
        {homeCartNotice && (
  <div className="cart-toast" role="status">
    <span>✓</span>
    {homeCartNotice}
    <Link to="/cart">View Cart</Link>
  </div>
)}

        <div className="trending-header">
          <div>
            <span className="trending-label">TRENDING NOW</span>
            <h2>Most Loved Styles</h2>
          </div>

          <button
            className="view-all-btn"
            onClick={() => setShowAllProducts(!showAllProducts)}
          >
            {showAllProducts ? "Show Less" : "Shop All"}
            <span>→</span>
          </button>
        </div>
{productsLoading && (
  <p role="status">Loading products...</p>
)}

{productsError && (
  <p role="alert">{productsError}</p>
)}
        <div className="products-grid">

          {visibleProducts.map((product) => {

            const isWishlisted = wishlistItems.some(
              (item) => item.id === product.id
            );

            return (
              <div className="product-card" key={product.id}>

                <div className="product-image-wrapper">

<Link to={`/product/${product.id}`} className="product-image-link">
  <img
    src={`/images/products/${product.image}`}
    alt={product.name}
    className="product-image"
    loading="lazy"
decoding="async"
  />
</Link>


                  <span className="discount-badge">
                    -{product.discount}
                  </span>

                  <button
                    type="button"
                    className="product-wishlist"
                    onClick={() => toggleWishlist(product)}
                    aria-label={
                      isWishlisted
                        ? `Remove ${product.name} from wishlist`
                        : `Add ${product.name} to wishlist`
                    }
                    aria-pressed={isWishlisted}
                  >
                    <Heart
                      size={19}
                      fill={isWishlisted ? "#bd5968" : "none"}
                      color={isWishlisted ? "#bd5968" : "currentColor"}
                    />
                  </button>

                </div>

                <div className="product-details">

                  <h3>{product.name}</h3>

                  <div className="product-prices">

                    <span className="current-price">
                      ${product.price.toFixed(2)}
                    </span>

                    <span className="old-price">
                      ${product.oldPrice.toFixed(2)}
                    </span>

                  </div>

                  <div className="product-rating">

                    <span className="stars">★★★★★</span>

                    <span className="rating-number">
                      {product.rating}
                    </span>

                    <span className="review-count">
                      ({product.reviews})
                    </span>

                  </div>

                  <div className="home-product-actions">


                    <button
                      type="button"
                      className="shop-add-btn"
                     onClick={() => handleHomeAddToCart(product)}
                    >
                      <ShoppingBag size={16} />
                      Add to Cart
                    </button>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </section>


      {/* SECTION 6 - FEATURED COLLECTION */}

      <section className="featured-collection">

        <div className="promo-grid">

          <a href="/shop?category=Women" className="promo-card">
            <img
              src="/images/01-fall-collection.png"
              alt="Fall Collection"
            />
            <div className="promo-content">
              <span>THE FALL COLLECTION</span>
              <h2>Cozy Layers<br />for the Season</h2>
              <p>Timeless pieces in warm,<br />rich tones.</p>
              <strong>Shop Fall Collection →</strong>
            </div>
          </a>

          <a href="/shop?category=Sale" className="promo-card">
            <img
              src="/images/02-knitwear-collection.png"
              alt="Knitwear Collection"
            />
            <div className="promo-content">
              <span>LIMITED TIME</span>
              <h2>Up to<br /><b>50% Off</b></h2>
              <p>On selected styles</p>
              <strong>Shop the Sale →</strong>
            </div>
          </a>

        </div>

        <div className="featured-grid">

          <div className="featured-intro">
            <span>FEATURED COLLECTION</span>
            <h2>New Season<br />Collection</h2>
            <p>
              Fresh silhouettes, modern essentials
              and elevated everyday looks for
              a new season.
            </p>
            <a href="/shop?category=All" className="collection-btn">
              Explore the Collection →
            </a>
          </div>

          <a href="/shop?category=Tops" className="featured-card">
            <img
              src="/images/03-elegant-tops.png"
              alt="Elegant Tops"
            />
            <span>Elegant Tops →</span>
          </a>

          <a href="/shop?category=Dresses" className="featured-card">
            <img
              src="/images/04-seasonal-dress.png"
              alt="Seasonal Dresses"
            />
            <span>Seasonal Dresses →</span>
          </a>

          <a href="/shop?category=Jackets" className="featured-card">
            <img
              src="/images/05-chic-outerwear.png"
              alt="Chic Outerwear"
            />
            <span>Chic Outerwear →</span>
          </a>

        </div>
      </section>

{/* SHOPPING BENEFITS BAR */}
<section className="shopping-benefits">
  <div className="benefits-container">

    <div className="benefit-item">
      <Truck size={38} strokeWidth={1.6} />
      <div>
        <h3>Free Shipping</h3>
        <p>On orders over $99</p>
      </div>
    </div>

    <div className="benefit-item">
      <RefreshCw size={38} strokeWidth={1.6} />
      <div>
        <h3>Easy Returns</h3>
        <p>Within 30 days</p>
      </div>
    </div>

    <div className="benefit-item">
      <ShieldCheck size={38} strokeWidth={1.6} />
      <div>
        <h3>Secure Payment</h3>
        <p>Your data is always protected</p>
      </div>
    </div>

    <div className="benefit-item">
      <Headset size={38} strokeWidth={1.6} />
      <div>
        <h3>24/7 Support</h3>
        <p>We're here to help anytime</p>
      </div>
    </div>

  </div>
</section>

{/* NEWSLETTER SECTION */}
<section className="newsletter-section">

  <div className="newsletter-flowers">
    <Flower2 size={115} strokeWidth={1} />
    <Flower2 size={75} strokeWidth={1} />
  </div>

  <div className="newsletter-icon">
    <Mail size={43} strokeWidth={1.5} />
  </div>

  <div className="newsletter-content">
    <h2>Join the LuxeLane Club</h2>
    <p>
      Get 10% off your first order, early access to new arrivals,
      exclusive deals, and style inspiration.
    </p>
  </div>
<form
  className="newsletter-form"
  onSubmit={handleNewsletterSubmit}
>

    <input
      type="email"
      placeholder="Enter your email address"
      value={newsletterEmail}
onChange={(e) => setNewsletterEmail(e.target.value)}
      required
    />

    <button type="submit">
      Subscribe →
    </button> 
    {newsletterMessage && (
  <p className="newsletter-message" role="status">
    {newsletterMessage}
  </p>
)}
  </form>

</section>

{/* SECTION - FOOTER */}

<footer className="luxelane-footer">
  <div className="footer-inner">

    {/* BRAND */}
    <div className="footer-brand">
      <a href="/" className="footer-logo">
        <span>LuxeLane</span>
        <small>FASHION & LIFESTYLE</small>
      </a>

      <p>
        Modern fashion for women, men and kids.
        Timeless style, quality you can trust,
        and looks for every occasion.
      </p>

     <div className="footer-socials">
  <a href="#instagram" aria-label="Instagram">
    <Camera />
  </a>

  <a href="#facebook" aria-label="Facebook">
    <Users />
  </a>

  <a href="#pinterest" aria-label="Pinterest">
    <Gem />
  </a>

  <a href="#tiktok" aria-label="TikTok">
    <Music2 />
  </a>

  <a href="#youtube" aria-label="YouTube">
    <CirclePlay />
  </a>
</div>
    </div>

    {/* SHOP */}
    <div className="footer-column">
      <h3>Shop</h3>
      <Link to="/shop?category=Women">Women</Link>
      <Link to="/shop?category=Men">Men</Link>
      <Link to="/shop?category=Kids">Kids</Link>
      <Link to="/shop?category=Accessories">Accessories</Link>
     <Link to="/shop?category=Sale">Sale</Link>
      <Link to="/shop">New Arrivals</Link>
    </div>

    {/* HELP */}
    <div className="footer-column">
      <h3>Help</h3>
      <Link to="/faq">FAQs</Link>
     <Link to="/shipping">Shipping & Delivery</Link>
<Link to="/returns">Returns & Exchanges</Link>
<Link to="/tracking">Order Tracking</Link>
<Link to="/size-guide">Size Guide</Link>
      <a href="/#contact">Contact Us</a>
    </div>

    {/* ABOUT */}
    <div className="footer-column">
      <h3>About</h3>
     <Link to="/about">Our Story</Link>
      <Link to="/sustainability">Sustainability</Link>
      <Link to="/careers">Careers</Link>
     <Link to="/press">Press</Link>
<Link to="/blog">Blog</Link> 
     
    </div>

    {/* CONTACT */}
    <div className="footer-column footer-contact" id="contact">
      <h3>Contact</h3>

      <p><Phone size={17} /> +92 226 56989</p>
      <p><Mail size={17} /> luxelane@support.com</p>
      <p><MapPin size={17} /> Hyderabad, Sindh, Pakistan</p>
      <p><Clock size={17} /> Mon – Sun, 9:00 AM – 11:00 PM</p>
    </div>

  </div>

  {/* COPYRIGHT */}
  <div className="footer-bottom">
    <p>© 2026 LuxeLane. All rights reserved.</p>

    <div>
      <a href="#privacy">Privacy Policy</a>
      <span>|</span>
      <a href="#terms">Terms of Service</a>
      <span>|</span>
      <a href="#cookies">Cookie Policy</a>
    </div>
  </div>
</footer>



    </div>
  );
}

export default Home;
