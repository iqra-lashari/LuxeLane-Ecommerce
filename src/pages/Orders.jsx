
import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Package, ShoppingBag } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Orders() {
  const { token, isAuthenticated, logout } = useAuth();

  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isAuthenticated || !token) return;

    const controller = new AbortController();

    const loadOrders = async () => {
      try {
        setIsLoading(true);
        setError("");

        const response = await fetch(
          `${API_URL}/api/orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            },
            signal: controller.signal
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
            data.message || "Unable to load orders."
          );
        }

        setOrders(data.orders || []);

      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    loadOrders();

    return () => controller.abort();

  }, [token, isAuthenticated, logout]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const buttonStyle = {
    display: "inline-block",
    background: "#bd5968",
    color: "white",
    padding: "12px 24px",
    borderRadius: "30px",
    textDecoration: "none",
    fontSize: "13px"
  };

  return (
    <main style={{
      background: "#fffaf8",
      minHeight: "100vh",
      padding: "60px 7%",
      color: "#30201d"
    }}>

      <div style={{
        maxWidth: "1000px",
        margin: "auto"
      }}>

        <Link to="/profile" style={{
          color: "#bd5968",
          textDecoration: "none"
        }}>
          ← Back to My Account
        </Link>

        <div style={{
          textAlign: "center",
          margin: "35px 0"
        }}>

          <p style={{
            color: "#bd5968",
            letterSpacing: "3px",
            fontSize: "12px"
          }}>
            LUXELANE
          </p>

          <h1 style={{
            fontFamily: "Georgia, serif",
            fontSize: "40px"
          }}>
            My Orders
          </h1>

          <p style={{ color: "#806b66" }}>
            View and track your previous purchases.
          </p>

        </div>

        {isLoading && (
          <p style={{ textAlign: "center" }}>
            Loading your orders...
          </p>
        )}

        {error && (
          <p role="alert" style={{
            color: "#b42318",
            textAlign: "center"
          }}>
            {error}
          </p>
        )}

        {!isLoading && !error && orders.length === 0 && (
          <div style={{
            background: "white",
            borderRadius: "14px",
            padding: "45px",
            textAlign: "center",
            border: "1px solid #f0dfda"
          }}>

            <ShoppingBag size={45} color="#bd5968" />

            <h2>No Orders Yet</h2>

            <p>Your order history will appear here.</p>

            <Link to="/shop" style={buttonStyle}>
              Start Shopping
            </Link>

          </div>
        )}

        <div style={{
          display: "grid",
          gap: "20px"
        }}>

          {orders.map((order) => (
            <article
              key={order.id}
              style={{
                background: "white",
                border: "1px solid #f0dfda",
                borderRadius: "14px",
                padding: "25px"
              }}
            >

              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "15px"
              }}>

                <div>
                  <Package size={24} color="#bd5968" />

                  <h3>{order.order_number}</h3>

                  <p style={{
                    color: "#806b66",
                    fontSize: "13px"
                  }}>
                    {new Date(
                      order.created_at
                    ).toLocaleDateString("en-GB")}
                  </p>
                </div>

                <span style={{
                  background:
                    order.order_status === "cancelled"
                      ? "#fce8e8"
                      : "#eaf6ed",
                  color:
                    order.order_status === "cancelled"
                      ? "#a61b1b"
                      : "#18743a",
                  padding: "9px 18px",
                  borderRadius: "30px",
                  fontSize: "12px",
                  fontWeight: "600"
                }}>
                  {order.order_status.toUpperCase()}
                </span>

              </div>

              <hr style={{
                border: "none",
                borderTop: "1px solid #f0dfda"
              }} />

              <div style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(150px, 1fr))",
                gap: "20px",
                padding: "15px 0"
              }}>

                <div>
                  <small>Total Items</small>
                  <p><strong>{order.total_items}</strong></p>
                </div>

                <div>
                  <small>Payment Method</small>
                  <p>
                    <strong>
                      {order.payment_method === "cod"
                        ? "Cash on Delivery"
                        : "Demo Payment"}
                    </strong>
                  </p>
                </div>

                <div>
                  <small>Payment Status</small>
                  <p>
                    <strong>
                      {order.payment_status === "demo_paid"
                        ? "Demo Paid"
                        : "Pending"}
                    </strong>
                  </p>
                </div>

                <div>
                  <small>Order Total</small>
                  <p style={{ color: "#bd5968" }}>
                    <strong>
                      ${Number(order.total_amount).toFixed(2)}
                    </strong>
                  </p>
                </div>

              </div>

              <Link
                to={`/tracking?order=${encodeURIComponent(
                  order.order_number
                )}`}
                style={buttonStyle}
              >
                Track Order →
              </Link>

            </article>
          ))}

        </div>

      </div>

    </main>
  );
}

export default Orders;
