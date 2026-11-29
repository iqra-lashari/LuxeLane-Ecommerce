
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingBag, Trash2, Plus, Minus } from "lucide-react";

function Cart() {
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  return (
    <main className="cart-page">
      <div className="cart-container">
        <h1>Shopping Cart</h1>
        <p className="cart-subtitle">
          Your favorite styles, ready for you.
        </p>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <ShoppingBag size={55} />
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added anything yet.</p>
            <Link to="/shop" className="cart-shop-btn">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cartItems.map((item) => (
                <div className="cart-item" key={item.id}>
                  <img
                    src={`/images/products/${item.image}`}
                    alt={item.name}
                  />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>${item.price.toFixed(2)}</p>

                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                      >
                        <Minus size={15} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    <strong>
                      ${(item.price * item.quantity).toFixed(2)}
                    </strong>

                    <button
                      className="remove-item"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={18} />
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Order Summary</h2>

              <div className="cart-total">
                <span>Subtotal</span>
                <strong>${cartTotal.toFixed(2)}</strong>
              </div>

              <div className="cart-total">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="cart-grand-total">
                <span>Total</span>
                <strong>${cartTotal.toFixed(2)}</strong>
              </div>

             
<button
  type="button"
  className="checkout-btn"
  onClick={() => navigate("/checkout")}
>
  Proceed to Checkout
</button>


              <Link to="/shop" className="continue-shopping">
                Continue Shopping
              </Link>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default Cart;
