
import { useState, useRef } from "react";
import { Link, Navigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Checkout() {
  const {
    cartItems,
    cartTotal,
    refreshCart,
    cartLoading,
    cartError
  } = useCart();

  const {
    user,
    token,
    isAuthenticated,
    logout
  } = useAuth();

  const [orderPlaced, setOrderPlaced] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const submittingRef = useRef(false);

  const shipping = cartTotal >= 100 ? 0 : 5.99;
  const grandTotal = cartTotal + shipping;

  const inputStyle = {
    width: "100%",
    padding: "13px",
    border: "1px solid #e5c9c5",
    borderRadius: "8px",
    boxSizing: "border-box",
    marginTop: "8px",
    fontSize: "14px"
  };

  const fieldStyle = {
    marginBottom: "20px"
  };

  const labelStyle = {
    fontWeight: "500",
    fontSize: "14px"
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submittingRef.current) return;

    setError("");

    if (!isAuthenticated || !token) {
      setError("Please sign in before checkout.");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your shopping cart is empty.");
      return;
    }

    const form = new FormData(e.currentTarget);

    const orderData = {
      fullName: form.get("name"),
      email: form.get("email"),
      phone: form.get("phone"),
      address: form.get("address"),
      city: form.get("city"),
      postalCode: form.get("postalCode"),
      country: form.get("country"),
      paymentMethod: form.get("payment")
    };

    submittingRef.current = true;
    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(orderData)
        }
      );

      if (
        response.status === 401 ||
        response.status === 403
      ) {
        logout();
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to place order."
        );
      }

      setOrderPlaced(data.order);
      await refreshCart().catch(console.error);

    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      submittingRef.current = false;
      setIsLoading(false);
    }
  };

  // PROTECTED CHECKOUT

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // ORDER CONFIRMATION

  if (orderPlaced) {
    return (
      <main style={{
        background: "#fffaf8",
        minHeight: "100vh",
        padding: "70px 7%",
        color: "#30201d"
      }}>

        <div style={{
          maxWidth: "650px",
          margin: "auto",
          background: "white",
          padding: "40px",
          borderRadius: "16px",
          border: "1px solid #f0dfda",
          textAlign: "center"
        }}>

          <div style={{
            fontSize: "55px",
            color: "#16a34a"
          }}>
            ✓
          </div>

          <h1 style={{
            fontFamily: "Georgia, serif"
          }}>
            Thank You for Your Order!
          </h1>

          <p style={{ color: "#806b66" }}>
            Your order has been placed successfully.
          </p>

          <h3>
            Order Number: {orderPlaced.order_number}
          </h3>

          <hr />

          <p>
            <strong>Name:</strong>{" "}
            {orderPlaced.full_name}
          </p>

          <p>
            <strong>Email:</strong>{" "}
            {orderPlaced.email}
          </p>

          <p>
            <strong>Payment:</strong>{" "}
            {orderPlaced.payment_method === "cod"
              ? "Cash on Delivery"
              : "Demo Payment"}
          </p>

          <p>
            <strong>Payment Status:</strong>{" "}
            {orderPlaced.payment_status === "demo_paid"
              ? "Demo Paid"
              : "Pending"}
          </p>

          <p style={{ color: "#16a34a" }}>
            <strong>Order Status:</strong>{" "}
            {orderPlaced.order_status.toUpperCase()}
          </p>

          <p>
            Subtotal: $
            {Number(orderPlaced.subtotal).toFixed(2)}
          </p>

          <p>
            Shipping:{" "}
            {Number(orderPlaced.shipping_cost) === 0
              ? "FREE"
              : `$${Number(
                  orderPlaced.shipping_cost
                ).toFixed(2)}`}
          </p>

          <h3>
            Total: $
            {Number(orderPlaced.total_amount).toFixed(2)}
          </h3>

          <p style={{
            color: "#806b66",
            lineHeight: "1.7"
          }}>
            Your order has been saved successfully.
            This is a portfolio demonstration.
            No real payment has been processed.
          </p>

          <a  href={`/tracking?order=${encodeURIComponent(orderPlaced.order_number)}`}style={{
            display: "inline-block",
            background: "#30201d",
            color: "white",
            padding: "14px 30px",
            borderRadius: "30px",
            textDecoration: "none",
            margin: "10px"
          }}>
            Track Order
          </a>

          <a href="/shop" style={{
            display: "inline-block",
            background: "#bd5968",
            color: "white",
            padding: "14px 30px",
            borderRadius: "30px",
            textDecoration: "none",
            margin: "10px"
          }}>
            Continue Shopping →
          </a>

        </div>
      </main>
    );
  }

  // CART LOADING

  if (cartLoading) {
    return (
      <main style={{
        background: "#fffaf8",
        minHeight: "100vh",
        padding: "100px 20px",
        textAlign: "center",
        color: "#30201d"
      }}>
        <h2>Loading your shopping cart...</h2>
      </main>
    );
  }

  // CART ERROR

  if (cartError && cartItems.length === 0) {
    return (
      <main style={{
        background: "#fffaf8",
        minHeight: "100vh",
        padding: "100px 20px",
        textAlign: "center"
      }}>
        <h2>Unable to load your cart</h2>
        <p>{cartError}</p>
        <Link to="/cart">Back to Cart</Link>
      </main>
    );
  }

  // EMPTY CART

  if (cartItems.length === 0) {
    return (
      <main style={{
        background: "#fffaf8",
        minHeight: "100vh",
        padding: "100px 20px",
        textAlign: "center",
        color: "#30201d"
      }}>

        <h1>Your Cart is Empty</h1>

        <p>Add some products before checkout.</p>

        <Link to="/shop">
          Continue Shopping
        </Link>

      </main>
    );
  }

  return (
    <main style={{
      background: "#fffaf8",
      minHeight: "100vh",
      padding: "60px 7%",
      color: "#30201d"
    }}>

      <div style={{
        maxWidth: "1100px",
        margin: "auto"
      }}>

        <Link to="/cart" style={{
          color: "#bd5968",
          textDecoration: "none"
        }}>
          ← Back to Cart
        </Link>

        <div style={{
          textAlign: "center",
          margin: "25px 0 40px"
        }}>

          <p style={{
            color: "#bd5968",
            letterSpacing: "3px",
            fontSize: "13px"
          }}>
            LUXELANE
          </p>

          <h1 style={{
            fontFamily: "Georgia, serif",
            fontSize: "40px"
          }}>
            Checkout
          </h1>

          <p style={{ color: "#806b66" }}>
            Complete your details to place your order.
          </p>

        </div>

        <div style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          alignItems: "start"
        }}>

          {/* CUSTOMER FORM */}

          <form onSubmit={handleSubmit} style={{
            background: "white",
            padding: "30px",
            borderRadius: "14px",
            border: "1px solid #f0dfda"
          }}>

            <h2 style={{
              fontFamily: "Georgia, serif",
              marginTop: 0
            }}>
              Customer Information
            </h2>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                Full Name
              </label>

              <input
                style={inputStyle}
                type="text"
                name="name"
                placeholder="Enter your full name"
                defaultValue={user?.name || ""}
                maxLength={150}
                required
              />
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                Email Address
              </label>

              <input
                style={inputStyle}
                type="email"
                name="email"
                placeholder="Enter your email"
                defaultValue={user?.email || ""}
                maxLength={255}
                required
              />
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                Phone Number
              </label>

              <input
                style={inputStyle}
                type="tel"
                name="phone"
                placeholder="Enter your phone number"
                minLength={7}
                maxLength={30}
                required
              />
            </div>

            <hr style={{
              border: "none",
              borderTop: "1px solid #f0dfda",
              margin: "28px 0"
            }} />

            <h2 style={{
              fontFamily: "Georgia, serif"
            }}>
              Shipping Address
            </h2>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                Street Address
              </label>

              <input
                style={inputStyle}
                type="text"
                name="address"
                placeholder="House number and street"
                maxLength={1000}
                required
              />
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                City
              </label>

              <input
                style={inputStyle}
                type="text"
                name="city"
                placeholder="Enter your city"
                maxLength={100}
                required
              />
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                Postal Code
              </label>

              <input
                style={inputStyle}
                type="text"
                name="postalCode"
                placeholder="Enter postal code"
                maxLength={30}
                required
              />
            </div>

            <div style={fieldStyle}>
              <label style={labelStyle}>
                Country
              </label>

              <input
                style={inputStyle}
                type="text"
                name="country"
                placeholder="Enter your country"
                maxLength={100}
                required
              />
            </div>

            <hr style={{
              border: "none",
              borderTop: "1px solid #f0dfda",
              margin: "28px 0"
            }} />

            <h2 style={{
              fontFamily: "Georgia, serif"
            }}>
              Payment Method
            </h2>

            <div style={fieldStyle}>

              <select
                name="payment"
                style={inputStyle}
                required
                defaultValue="cod"
              >

                <option value="cod">
                  Cash on Delivery
                </option>

                <option value="demo">
                  Card (Demo Only)
                </option>

              </select>

            </div>

            <p style={{
              fontSize: "12px",
              color: "#806b66",
              lineHeight: "1.6"
            }}>
              This is a demonstration store.
              No real payment will be collected.
            </p>

            {error && (
              <div
                role="alert"
                style={{
                  background: "#fff0f0",
                  border: "1px solid #efb5b5",
                  padding: "12px",
                  borderRadius: "8px",
                  color: "#b42318",
                  fontSize: "13px",
                  marginBottom: "15px"
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                padding: "16px",
                background: isLoading
                  ? "#d7a5ad"
                  : "#bd5968",
                color: "white",
                border: "none",
                borderRadius: "30px",
                cursor: isLoading
                  ? "not-allowed"
                  : "pointer",
                fontSize: "15px",
                marginTop: "15px"
              }}
            >
              {isLoading
                ? "Placing Order..."
                : "Place Order →"}
            </button>

          </form>

          {/* ORDER SUMMARY */}

          <div style={{
            background: "white",
            padding: "28px",
            borderRadius: "14px",
            border: "1px solid #f0dfda"
          }}>

            <h2 style={{
              fontFamily: "Georgia, serif",
              marginTop: 0
            }}>
              Order Summary
            </h2>

            {cartItems.map((item) => (
              <div key={item.id} style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "12px",
                padding: "15px 0",
                borderBottom: "1px solid #f0dfda"
              }}>

                <div>

                  <strong>{item.name}</strong>

                  <p style={{
                    color: "#806b66",
                    fontSize: "13px"
                  }}>
                    Quantity: {item.quantity}
                  </p>

                </div>

                <strong>
                  ${(Number(item.price) *
                    Number(item.quantity)).toFixed(2)}
                </strong>

              </div>
            ))}

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "25px"
            }}>

              <span>Subtotal</span>

              <strong>
                ${Number(cartTotal).toFixed(2)}
              </strong>

            </div>

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "18px"
            }}>

              <span>Shipping</span>

              <strong>
                {shipping === 0
                  ? "FREE"
                  : `$${shipping.toFixed(2)}`}
              </strong>

            </div>

            <hr style={{
              border: "none",
              borderTop: "1px solid #f0dfda",
              margin: "22px 0"
            }} />

            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "19px"
            }}>

              <strong>Total</strong>

              <strong style={{ color: "#bd5968" }}>
                ${grandTotal.toFixed(2)}
              </strong>

            </div>

            <p style={{
              color: "#806b66",
              fontSize: "13px",
              marginTop: "20px",
              lineHeight: "1.7"
            }}>
              Free standard shipping on orders of
              $100 or above.
            </p>

          </div>

        </div>
      </div>
    </main>
  );
}

export default Checkout;
