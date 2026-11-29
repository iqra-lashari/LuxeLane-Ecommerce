
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Heart, ShoppingBag, Search } from "lucide-react";



const API_URL = "http://localhost:5000";

const categories = [
  "Dresses",
  "Tops",
  "Jackets",
  "Women",
  "Pants",
  "Shoes",
  "Bags",
  "Kids",
  "Men",
  "Accessories",
];

function getProductImage(image) {
  if (!image) return "";

  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("/")
  ) {
    return image;
  }

  if (image.startsWith("images/")) {
    return `/${image}`;
  }

  return `/images/products/${image}`;
}

function Shop() {
  const { addToCart, wishlistItems, toggleWishlist } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [cartNotice, setCartNotice] = useState("");
  const [addedProductId, setAddedProductId] = useState(null);

  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("search") || ""
  );

  const [category, setCategory] = useState(
    searchParams.get("category") || "All"
  );

  const [sort, setSort] = useState("default");

  // FETCH PRODUCTS FROM POSTGRESQL DATABASE
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProducts() {
      setLoading(true);
      setLoadError("");

      try {
        const response = await fetch(
          `${API_URL}/api/products`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to load products.");
        }

        const data = await response.json();

        if (!data.success || !Array.isArray(data.products)) {
          throw new Error("Invalid products response.");
        }

        const databaseProducts = data.products.map((item) => ({
          ...item,
          id: item.id,
          name: item.name,
          description: item.description || "",
          image: item.image,
          price: Number(item.price),
          category: item.category || "Other",
          stock: Number(item.stock ?? 0),
        }));

        setProducts(databaseProducts);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Products loading error:", error);

          setLoadError(
            "Unable to load products. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProducts();

    return () => controller.abort();

  }, [reloadKey]);

  // ADD TO CART
  const handleAddToCart = (product) => {
    addToCart(product);

    setAddedProductId(product.id);
    setCartNotice(`${product.name} added to your cart!`);

    setTimeout(() => {
      setAddedProductId(null);
      setCartNotice("");
    }, 1800);
  };

  // SEARCH, FILTER AND SORT
  const filteredProducts = products
    .filter((product) =>
      product.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) => {
      if (category === "All") return true;

      if (category === "Sale") {
        return (
          Boolean(product.discount) ||
          Number(product.oldPrice) > Number(product.price)
        );
      }

      return product.category === category;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;

      return a.id - b.id;
    });

  return (
    <main className="shop-page">

      {/* CART NOTIFICATION */}
      {cartNotice && (
        <div className="cart-toast" role="status">
          <span>✓</span>
          {cartNotice}
          <Link to="/cart">View Cart</Link>
        </div>
      )}

      {/* PAGE HEADING */}
      <div className="shop-heading">
        <span>DISCOVER YOUR STYLE</span>
        <h1>Shop All Products</h1>
        <p>Explore our latest fashion collection.</p>
      </div>

      {/* SEARCH AND FILTERS */}
      <div className="shop-toolbar">

        <div className="shop-search">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>

          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

      </div>

      {/* PRODUCT COUNT */}
      <p className="shop-count">
        Showing {filteredProducts.length} products
      </p>

      {/* LOADING */}
      {loading && (
        <p className="shop-loading">
          Loading products...
        </p>
      )}

      {/* ERROR */}
      {!loading && loadError && (
        <div className="shop-empty">
          <p>{loadError}</p>

          <button
            onClick={() => setReloadKey((prev) => prev + 1)}
          >
            Try Again
          </button>
        </div>
      )}

      {/* PRODUCT GRID */}
      {!loading && !loadError && (
        <div className="products-grid">

          {filteredProducts.map((product) => (

            <article className="product-card" key={product.id}>

              <div className="product-image-wrapper">

                <Link to={`/product/${product.id}`}>
                  <img
                    src={getProductImage(product.image)}
                    alt={product.name}
                    className="product-image"
                    loading="lazy"
                  />
                </Link>

                {/* WISHLIST */}
                <button
                  className="product-wishlist"
                  onClick={() => toggleWishlist(product)}
                  aria-label="Toggle wishlist"
                >
                  <Heart
                    size={19}
                    fill={
                      wishlistItems.some(
                        (item) => item.id === product.id
                      )
                        ? "#bd5968"
                        : "none"
                    }
                    color={
                      wishlistItems.some(
                        (item) => item.id === product.id
                      )
                        ? "#bd5968"
                        : "currentColor"
                    }
                  />
                </button>

              </div>

              {/* PRODUCT DETAILS */}
              <div className="product-details">

                <h3>{product.name}</h3>

                <div className="product-prices">
                  <span className="current-price">
                    ${product.price.toFixed(2)}
                  </span>
                </div>

                <div className="product-rating">
                  <span className="stars">★★★★★</span>
                </div>

                <button
                  className={`shop-add-btn ${
                    addedProductId === product.id ? "added" : ""
                  }`}
                  onClick={() => handleAddToCart(product)}
                  disabled={product.stock <= 0}
                >
                  <ShoppingBag size={16} />

                  {product.stock <= 0
                    ? "Out of Stock"
                    : addedProductId === product.id
                    ? "Added to Cart ✓"
                    : "Add to Cart"}
                </button>

              </div>

            </article>

          ))}

        </div>
      )}

      {/* NO PRODUCTS */}
      {!loading &&
        !loadError &&
        filteredProducts.length === 0 && (
          <p className="shop-empty">
            No products found.
          </p>
        )}

      <div className="shop-back">
        <Link to="/">← Back to Home</Link>
      </div>

    </main>
  );
}

export default Shop;
