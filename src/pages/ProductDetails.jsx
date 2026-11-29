
import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

const API_URL = "http://localhost:5000";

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

function ProductDetails() {
  const { id } = useParams();

  const {
    addToCart,
    wishlistItems,
    toggleWishlist
  } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [message, setMessage] = useState("");
  const [quantity, setQuantity] = useState(1);

  // FETCH INDIVIDUAL PRODUCT FROM DATABASE
  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      setLoading(true);
      setError("");
      setProduct(null);

      try {
        const response = await fetch(
          `${API_URL}/api/products/${id}`,
          { signal: controller.signal }
        );

        if (response.status === 404) {
          throw new Error("Product not found.");
        }

        if (!response.ok) {
          throw new Error("Unable to load product details.");
        }

        const data = await response.json();

        if (!data.success || !data.product) {
          throw new Error("Invalid product response.");
        }

        const databaseProduct = {
          ...data.product,
          id: Number(data.product.id),
          name: data.product.name,
          description: data.product.description || "",
          price: Number(data.product.price),
          category: data.product.category,
          image: data.product.image,
          stock: Number(data.product.stock ?? 0),
        };

        setProduct(databaseProduct);
        setQuantity(1);

      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Product Details API Error:", err);
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();

  }, [id, reloadKey]);

  // LOADING STATE
  if (loading) {
    return (
      <div style={{
        padding: "100px 20px",
        textAlign: "center",
        background: "#fffaf8",
        minHeight: "100vh"
      }}>
        <h2>Loading Product Details...</h2>
      </div>
    );
  }

  // ERROR STATE
  if (error || !product) {
    return (
      <div style={{
        padding: "100px 20px",
        textAlign: "center",
        background: "#fffaf8",
        minHeight: "100vh"
      }}>
        <h2>{error || "Product not found."}</h2>

        <button
          onClick={() => setReloadKey(prev => prev + 1)}
          style={{
            padding: "12px 25px",
            background: "#bd5968",
            color: "white",
            border: "none",
            borderRadius: "25px",
            cursor: "pointer",
            margin: "15px"
          }}
        >
          Try Again
        </button>

        <br />

        <Link to="/shop">← Back to Shop</Link>
      </div>
    );
  }

  const isWishlisted = wishlistItems.some(
    item => item.id === product.id
  );

  // ADD TO CART
  const handleAddToCart = () => {
    if (quantity > product.stock || product.stock <= 0) {
      return;
    }

    addToCart(product, quantity);
    setMessage("Product added to cart successfully!");
  };

  return (
    <div style={{
      padding: "60px 7%",
      background: "#fffaf8",
      minHeight: "100vh"
    }}>

      <Link to="/shop" style={{
        color: "#8b514b",
        textDecoration: "none"
      }}>
        ← Back to Shop
      </Link>

      <div className="product-details-layout">

        {/* PRODUCT IMAGE */}
        <img
          className="product-detail-image"
          src={getProductImage(product.image)}
          alt={product.name}
          style={{
            width: "100%",
            maxHeight: "650px",
            height: "650px",
            objectFit: "contain",
            objectPosition: "center",
            backgroundColor: "#F7F1E8",
            padding: "12px",
            boxSizing: "border-box",
            borderRadius: "12px"
          }}
        />

        {/* PRODUCT INFORMATION */}
        <div className="product-detail-info">

          <p style={{ color: "#bd5968" }}>
            {product.category}
          </p>

          <h1 style={{
            fontFamily: "Georgia, serif",
            fontSize: "38px",
            color: "#3e2723"
          }}>
            {product.name}
          </h1>

          <h2 style={{ color: "#bd5968" }}>
            ${product.price.toFixed(2)}
          </h2>

          <div style={{
            color: "#c49a45",
            fontSize: "22px",
            margin: "15px 0"
          }}>
            ★★★★★
          </div>

          <p style={{
            color: "#765f59",
            lineHeight: "1.8"
          }}>
            {product.description ||
              "Discover timeless elegance with this beautiful LuxeLane collection piece. Designed for comfort, style and everyday sophistication."
            }
          </p>

          {/* STOCK INFORMATION */}
          <p style={{
            color: product.stock > 0 ? "#27845a" : "#bd5968",
            fontWeight: "600",
            marginTop: "18px"
          }}>
            {product.stock > 0
              ? `${product.stock} items available`
              : "Out of Stock"
            }
          </p>

          {/* QUANTITY SELECTOR */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            marginTop: "25px"
          }}>

            <strong>Quantity:</strong>

            <button
              type="button"
              disabled={quantity <= 1 || product.stock <= 0}
              onClick={() =>
                setQuantity(q => Math.max(1, q - 1))
              }
              style={{
                width: "38px",
                height: "38px",
                border: "1px solid #e5c9c5",
                borderRadius: "50%",
                background: "white",
                cursor: "pointer",
                fontSize: "20px"
              }}
            >
              −
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              disabled={quantity >= product.stock}
              onClick={() =>
                setQuantity(q => Math.min(product.stock, q + 1))
              }
              style={{
                width: "38px",
                height: "38px",
                border: "1px solid #e5c9c5",
                borderRadius: "50%",
                background: "white",
                cursor: "pointer",
                fontSize: "20px"
              }}
            >
              +
            </button>

          </div>

          {/* ACTION BUTTONS */}
          <button
            onClick={handleAddToCart}
            disabled={product.stock <= 0}
            style={{
              padding: "15px 30px",
              background: product.stock > 0 ? "#bd5968" : "#999",
              color: "white",
              border: "none",
              borderRadius: "30px",
              cursor: product.stock > 0 ? "pointer" : "not-allowed",
              marginTop: "20px",
              marginRight: "12px"
            }}
          >
            {product.stock > 0
              ? "Add to Cart"
              : "Out of Stock"
            }
          </button>

          <button
            onClick={() => toggleWishlist(product)}
            style={{
              padding: "15px 25px",
              background: "white",
              color: "#bd5968",
              border: "1px solid #bd5968",
              borderRadius: "30px",
              cursor: "pointer"
            }}
          >
            {isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
          </button>

          {/* SUCCESS MESSAGE */}
          {message && (
            <p
              role="status"
              style={{
                color: "green",
                marginTop: "15px"
              }}
            >
              {message}
            </p>
          )}

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
