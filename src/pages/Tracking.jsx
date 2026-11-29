
import { useState, useEffect, useRef } from "react";
import {
  Link,
  Navigate,
  useSearchParams
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Tracking() {
  const { token, isAuthenticated, logout } = useAuth();

  const [searchParams] = useSearchParams();

  const [orderNumber, setOrderNumber] = useState(
    searchParams.get("order") || ""
  );

  const [foundOrder, setFoundOrder] = useState(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const requestRef = useRef(null);

  const steps = [
    "Order Placed",
    "Order Confirmed",
    "Processing",
    "Shipped",
    "Delivered"
  ];

  const statusToStep = {
    pending: 0,
    confirmed: 1,
    processing: 2,
    shipped: 3,
    delivered: 4
  };

  const statusMessages = {
    pending: "Your order has been received.",
    confirmed: "Your order has been confirmed.",
    processing: "Your order is being prepared.",
    shipped: "Your order has been dispatched.",
    delivered: "Your order has been delivered.",
    cancelled: "Your order has been cancelled."
  };

  useEffect(() => {
    const number = searchParams.get("order");

    if (number) {
      setOrderNumber(number);
      setFoundOrder(null);
      setError("");
    }
  }, [searchParams]);

  useEffect(() => {
    return () => {
      requestRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (requestRef.current) {
      requestRef.current.abort();
    }

    setFoundOrder(null);
    setError("");

    const number = orderNumber.trim().toUpperCase();

    if (!number) {
      setError("Please enter your order number.");
      return;
    }

    if (number.length > 50) {
      setError("Invalid order number.");
      return;
    }

    const controller = new AbortController();

    requestRef.current = controller;

    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/orders/track/${encodeURIComponent(number)}`,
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
          data.message || "Unable to track your order."
        );
      }

      if (requestRef.current === controller) {
        setFoundOrder(data.tracking);
      }

    } catch (err) {
      if (
        err.name !== "AbortError" &&
        requestRef.current === controller
      ) {
        setError(err.message);
      }
    } finally {
      if (requestRef.current === controller) {
        setIsLoading(false);
        requestRef.current = null;
      }
    }
  };

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const currentStep = foundOrder
    ? statusToStep[foundOrder.order_status] ?? 0
    : 0;

  const isCancelled =
    foundOrder?.order_status === "cancelled";

  const inputStyle = {
    width: "100%",
    padding: "14px",
    margin: "10px 0 22px",
    border: "1px solid #e5c9c5",
    borderRadius: "8px",
    boxSizing: "border-box"
  };

  const detailStyle = {
    margin: "0 0 10px"
  };

  return (
    <main
      style={{
        background: "#fffaf8",
        minHeight: "100vh",
        padding: "70px 7%",
        color: "#30201d"
      }}
    >
      <div
        style={{
          maxWidth: "650px",
          margin: "auto",
          textAlign: "center"
        }}
      >

        <p
          style={{
            color: "#bd5968",
            letterSpacing: "3px",
            fontSize: "13px"
          }}
        >
          LUXELANE CUSTOMER CARE
        </p>

        <h1
          style={{
            fontFamily: "Georgia, serif",
            fontSize: "42px",
            margin: "18px 0"
          }}
        >
          Track Your Order
        </h1>

        <p style={{
          color: "#806b66",
          lineHeight: "1.8"
        }}>
          Enter your order number to check your order status.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            background: "#ffffff",
            padding: "35px",
            marginTop: "35px",
            borderRadius: "16px",
            border: "1px solid #f0dfda",
            textAlign: "left"
          }}
        >

          <label htmlFor="orderNumber">
            Order Number
          </label>

          <input
            id="orderNumber"
            type="text"
            placeholder="Enter your order number"
            value={orderNumber}
            maxLength={50}
            disabled={isLoading}
            onChange={(e) => {
              setOrderNumber(e.target.value);
              setFoundOrder(null);
              setError("");
            }}
            required
            style={inputStyle}
          />

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: "100%",
              padding: "15px",
              background: isLoading
                ? "#d7a5ad"
                : "#bd5968",
              color: "white",
              border: "none",
              borderRadius: "30px",
              cursor: isLoading
                ? "not-allowed"
                : "pointer",
              fontSize: "15px"
            }}
          >
            {isLoading
              ? "Tracking Order..."
              : "Track Order →"}
          </button>

          {error && (
            <p
              role="alert"
              style={{
                marginTop: "20px",
                color: "#b42318",
                lineHeight: "1.7"
              }}
            >
              {error}
            </p>
          )}

          {foundOrder && (
            <div
              style={{
                marginTop: "28px",
                paddingTop: "24px",
                borderTop: "1px solid #f0dfda"
              }}
            >

              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px"
                }}
              >

                <h2
                  style={{
                    fontFamily: "Georgia, serif",
                    fontSize: "22px",
                    margin: 0
                  }}
                >
                  Order Progress
                </h2>

                <span
                  style={{
                    background: isCancelled
                      ? "#fce8e8"
                      : "#eaf6ed",
                    color: isCancelled
                      ? "#b42318"
                      : "#18743a",
                    padding: "7px 14px",
                    borderRadius: "20px",
                    fontSize: "13px",
                    fontWeight: "600",
                    textTransform: "capitalize"
                  }}
                >
                  {foundOrder.order_status}
                </span>

              </div>

              {/* ORDER TIMELINE */}

              {!isCancelled && (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(5, minmax(0, 1fr))",
                    marginTop: "30px"
                  }}
                >

                  {steps.map((step, index) => {
                    const completed = index < currentStep;
                    const reached = index <= currentStep;

                    return (
                      <div
                        key={step}
                        style={{
                          position: "relative",
                          textAlign: "center",
                          minWidth: 0
                        }}
                      >

                        {index > 0 && (
                          <div
                            style={{
                              position: "absolute",
                              top: "16px",
                              left: "-50%",
                              width: "100%",
                              height: "3px",
                              background: reached
                                ? "#bd5968"
                                : "#eadbd7",
                              zIndex: 0
                            }}
                          />
                        )}

                        <div
                          style={{
                            position: "relative",
                            zIndex: 1,
                            width: "34px",
                            height: "34px",
                            borderRadius: "50%",
                            margin: "0 auto 10px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            background: reached
                              ? "#bd5968"
                              : "#f4e9e6",
                            color: reached
                              ? "#ffffff"
                              : "#9b8580",
                            border: "2px solid",
                            borderColor: reached
                              ? "#bd5968"
                              : "#eadbd7",
                            fontWeight: "bold",
                            fontSize: "13px",
                            boxShadow:
                              index === currentStep
                                ? "0 0 0 4px #f8e5e7"
                                : "none"
                          }}
                        >
                          {completed ? "✓" : index + 1}
                        </div>

                        <p
                          style={{
                            fontSize: "11px",
                            lineHeight: "1.4",
                            color: reached
                              ? "#5c373d"
                              : "#9b8580",
                            fontWeight:
                              index === currentStep
                                ? "700"
                                : "500",
                            margin: 0
                          }}
                        >
                          {step}
                        </p>

                      </div>
                    );
                  })}

                </div>
              )}

              {/* ACTUAL ORDER DETAILS */}

              <div
                style={{
                  marginTop: "28px",
                  background: "#fffaf8",
                  padding: "18px",
                  borderRadius: "10px",
                  lineHeight: "1.8",
                  overflowWrap: "anywhere"
                }}
              >

                <p style={detailStyle}>
                  <strong>Order Number:</strong>{" "}
                  {foundOrder.order_number}
                </p>

                <p style={detailStyle}>
                  <strong>Order Date:</strong>{" "}
                  {new Date(
                    foundOrder.created_at
                  ).toLocaleDateString("en-GB")}
                </p>

                <p style={detailStyle}>
                  <strong>Order Status:</strong>{" "}
                  <span style={{
                    textTransform: "capitalize"
                  }}>
                    {foundOrder.order_status}
                  </span>
                </p>

                <p style={detailStyle}>
                  <strong>Payment Method:</strong>{" "}
                  {foundOrder.payment_method === "cod"
                    ? "Cash on Delivery"
                    : "Demo Payment"}
                </p>

                <p style={detailStyle}>
                  <strong>Payment Status:</strong>{" "}
                  {foundOrder.payment_status === "demo_paid"
                    ? "Demo Paid"
                    : "Pending"}
                </p>

                <p style={detailStyle}>
                  <strong>Shipping Destination:</strong>{" "}
                  {foundOrder.city}, {foundOrder.country}
                </p>

                <p style={detailStyle}>
                  <strong>Order Total:</strong>{" "}
                  ${Number(
                    foundOrder.total_amount
                  ).toFixed(2)}
                </p>

                <p style={detailStyle}>
                  <strong>Estimated Delivery:</strong>{" "}
                  {foundOrder.order_status === "delivered"
                    ? "Delivered"
                    : isCancelled
                      ? "Not applicable"
                      : "Not available"}
                </p>

                <p style={{ margin: 0 }}>
                  <strong>Latest Update:</strong>{" "}
                  {statusMessages[foundOrder.order_status]
                    || "Order status unavailable."}
                </p>

              </div>

              <p
                style={{
                  fontSize: "12px",
                  color: "#806b66",
                  lineHeight: "1.7",
                  marginTop: "18px"
                }}
              >
                This is a portfolio demonstration.
                Order status is retrieved from our database.
                Live courier tracking is not available.
              </p>

            </div>
          )}

        </form>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "25px",
            flexWrap: "wrap",
            marginTop: "30px"
          }}
        >

          <Link
            to="/orders"
            style={{
              color: "#bd5968",
              textDecoration: "none"
            }}
          >
            ← My Orders
          </Link>

          <Link
            to="/"
            style={{
              color: "#bd5968",
              textDecoration: "none"
            }}
          >
            Back to Home
          </Link>

        </div>

      </div>
    </main>
  );
}

export default Tracking;
