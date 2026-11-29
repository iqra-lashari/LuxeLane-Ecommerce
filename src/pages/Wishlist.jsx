import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";

function Wishlist() {
    const [addedProductId, setAddedProductId] = useState(null);
const [cartNotice, setCartNotice] = useState("");

const handleAddToCart = (product) => {
  addToCart(product);

  setAddedProductId(product.id);
  setCartNotice(`${product.name} added to your cart!`);

  setTimeout(() => {
    setAddedProductId(null);
    setCartNotice("");
  }, 2000);
};
  const {
    wishlistItems,
    removeFromWishlist,
    addToCart,
  } = useCart();

  return (
    <main className="wishlist-page">
        {cartNotice && (
  <div className="cart-toast" role="status">
    <span>✓</span>
    {cartNotice}
    <Link to="/cart">View Cart</Link>
  </div>
)}
      <div className="wishlist-container">

        <div className="wishlist-heading">
          <span>YOUR FAVORITES</span>
          <h1>My Wishlist ♡</h1>
          <p>Your personally selected styles, all in one place.</p>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="empty-wishlist">
            <Heart size={55} />
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite styles and find them here.</p>

            <Link to="/shop" className="wishlist-shop-btn">
              Explore Collection
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">

            {wishlistItems.map((product) => (
              <article className="wishlist-card" key={product.id}>

                <div className="wishlist-image">
                  <img
                    src={`/images/products/${product.image}`}
                    alt={product.name}
                  />

                  <button
                    className="wishlist-remove"
                    onClick={() => removeFromWishlist(product.id)}
                    aria-label="Remove from wishlist"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>

                <div className="wishlist-details">
                  <h3>{product.name}</h3>

                  <strong>
                    ${product.price.toFixed(2)}
                  </strong>

    <button
  className={`wishlist-add-btn ${
    addedProductId === product.id ? "added" : ""
  }`}
  onClick={() => handleAddToCart(product)}
>
  <ShoppingBag size={16} />

  {addedProductId === product.id
    ? "Added to Cart ✓"
    : "Add to Cart"}
</button>
                </div>

              </article>
            ))}

          </div>
        )}

        <div className="wishlist-back">
          <Link to="/shop">← Continue Shopping</Link>
        </div>

      </div>
    </main>
  );
}

export default Wishlist;
