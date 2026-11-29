
import { useState } from "react";
import { Link } from "react-router-dom";

function Returns() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [product, setProduct] = useState("");
  const [requestType, setRequestType] = useState("Return");
  const [reason, setReason] = useState("");
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(null);

  const demoOrders = [
    {
      orderNumber: "LL-1001",
      email: "demo@luxelane.com",
      status: "Shipped"
    },
    {
      orderNumber: "LL-1002",
      email: "customer@luxelane.com",
      status: "Processing"
    },
    {
      orderNumber: "LL-1003",
      email: "delivered@luxelane.com",
      status: "Delivered"
    }
  ];

  const sections = [
    {
      icon: "📅",
      title: "30-Day Returns",
      text: "You can request a return within 30 days of receiving your order."
    },
    {
      icon: "👗",
      title: "Product Condition",
      text: "Items should be unused, unworn and in their original condition."
    },
    {
      icon: "🔄",
      title: "Easy Exchanges",
      text: "Need another size or style? Contact our support team for exchange assistance."
    },
    {
      icon: "💳",
      title: "Refund Process",
      text: "Eligible returns will be reviewed before the refund is processed."
    }
  ];

  const inputStyle = {
    width: "100%",
    padding: "14px",
    marginTop: "9px",
    marginBottom: "20px",
    border: "1px solid #e5c9c5",
    borderRadius: "8px",
    boxSizing: "border-box",
    fontSize: "14px",
    outlineColor: "#bd5968",
    background: "#fff"
  };

  const labelStyle = {
    fontSize: "14px",
    fontWeight: "500"
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const order = demoOrders.find(
      (item) =>
        item.orderNumber.toLowerCase() ===
          orderNumber.trim().toLowerCase() &&
        item.email.toLowerCase() ===
          email.trim().toLowerCase()
    );

    if (!order) {
      setError(
        "Sorry! No matching order found. Please check your order number and email."
      );
      setSubmitted(null);
      return;
    }

    if (order.status !== "Delivered") {
      setError(
        "Your order must be delivered before you can request a return or exchange. Current status: " +
          order.status
      );
      setSubmitted(null);
      return;
    }

    setSubmitted({
      orderNumber: order.orderNumber,
      product,
      requestType,
      reason,
      details
    });

    setError("");
  };

  return (
    <main style={{
      background: "#fffaf8",
      minHeight: "100vh",
      padding: "65px 7%",
      color: "#30201d"
    }}>

      {/* PAGE HEADER */}

      <div style={{
        textAlign: "center",
        marginBottom: "45px"
      }}>
        <p style={{
          color: "#bd5968",
          letterSpacing: "3px",
          fontSize: "13px",
          fontWeight: "600"
        }}>
          LUXELANE CUSTOMER CARE
        </p>

        <h1 style={{
          fontFamily: "Georgia, serif",
          fontSize: "42px",
          margin: "15px 0"
        }}>
          Returns & Exchanges
        </h1>

        <p style={{
          color: "#806b66",
          lineHeight: "1.8"
        }}>
          Your satisfaction matters. We're here to make returns easy.
        </p>
      </div>

      {/* RETURN POLICY CARDS */}

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "22px",
        maxWidth: "1100px",
        margin: "auto"
      }}>
        {sections.map((item, index) => (
          <div key={index} style={{
            background: "#ffffff",
            padding: "30px 24px",
            borderRadius: "14px",
            border: "1px solid #f0dfda"
          }}>
            <div style={{
              fontSize: "35px",
              marginBottom: "18px"
            }}>
              {item.icon}
            </div>

            <h3 style={{
              fontFamily: "Georgia, serif",
              fontSize: "21px",
              marginBottom: "12px"
            }}>
              {item.title}
            </h3>

            <p style={{
              color: "#806b66",
              lineHeight: "1.8",
              fontSize: "14px"
            }}>
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* RETURN REQUEST FORM */}

      <div style={{
        maxWidth: "750px",
        margin: "55px auto 0",
        background: "#ffffff",
        padding: "35px",
        borderRadius: "16px",
        border: "1px solid #f0dfda"
      }}>

        <div style={{ textAlign: "center" }}>
          <p style={{
            color: "#bd5968",
            letterSpacing: "2px",
            fontSize: "12px"
          }}>
            CUSTOMER SERVICE
          </p>

          <h2 style={{
            fontFamily: "Georgia, serif",
            fontSize: "29px",
            margin: "12px 0"
          }}>
            Request a Return or Exchange
          </h2>

          <p style={{
            color: "#806b66",
            fontSize: "14px",
            lineHeight: "1.7"
          }}>
            Complete the form below to submit your return or exchange request.
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{
          marginTop: "30px"
        }}>

          <label style={labelStyle} htmlFor="return-order">
            Order Number
          </label>

          <input
            id="return-order"
            type="text"
            placeholder="Example: LL-1003"
            value={orderNumber}
            onChange={(e) => {
              setOrderNumber(e.target.value);
              setError("");
              setSubmitted(null);
            }}
            required
            style={inputStyle}
          />

          <label style={labelStyle} htmlFor="return-email">
            Email Address
          </label>

          <input
            id="return-email"
            type="email"
            placeholder="Enter your order email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
              setSubmitted(null);
            }}
            required
            style={inputStyle}
          />

          <label style={labelStyle} htmlFor="return-product">
            Select Product / Collection
          </label>

          <select
            id="return-product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Choose a product</option>
            <option value="Elegant Tops">Elegant Tops</option>
            <option value="Seasonal Dresses">Seasonal Dresses</option>
            <option value="Chic Outerwear">Chic Outerwear</option>
            <option value="Knitwear Collection">Knitwear Collection</option>
            <option value="Other Product">Other Product</option>
          </select>

          <label style={labelStyle} htmlFor="request-type">
            Request Type
          </label>

          <select
            id="request-type"
            value={requestType}
            onChange={(e) => setRequestType(e.target.value)}
            style={inputStyle}
          >
            <option value="Return">Return</option>
            <option value="Exchange">Exchange</option>
          </select>

          <label style={labelStyle} htmlFor="return-reason">
            Reason for {requestType}
          </label>

          <select
            id="return-reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            required
            style={inputStyle}
          >
            <option value="">Select a reason</option>
            <option value="Wrong Size / Fit">Wrong Size / Fit</option>
            <option value="Damaged Product">Damaged Product</option>
            <option value="Wrong Item Received">Wrong Item Received</option>
            <option value="Changed My Mind">Changed My Mind</option>
            <option value="Product Not as Described">Product Not as Described</option>
            <option value="Other">Other</option>
          </select>

          <label style={labelStyle} htmlFor="return-details">
            Additional Details (Optional)
          </label>

          <textarea
            id="return-details"
            rows="4"
            placeholder="Tell us more about your request..."
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            style={{
              ...inputStyle,
              resize: "vertical",
              fontFamily: "inherit"
            }}
          />

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "16px",
              background: "#bd5968",
              color: "#ffffff",
              border: "none",
              borderRadius: "30px",
              cursor: "pointer",
              fontSize: "15px",
              fontWeight: "600"
            }}
          >
            Submit {requestType} Request →
          </button>

          {/* ERROR MESSAGE */}

          {error && (
            <p role="alert" style={{
              marginTop: "20px",
              padding: "15px",
              background: "#fff0f0",
              color: "#bd5968",
              borderRadius: "8px",
              lineHeight: "1.7",
              fontSize: "14px"
            }}>
              {error}
            </p>
          )}

          {/* SUCCESS MESSAGE */}

          {submitted && (
            <div role="status" style={{
              marginTop: "22px",
              padding: "20px",
              background: "#f2f8f0",
              borderRadius: "10px",
              color: "#355b3c",
              lineHeight: "1.9"
            }}>
              <h3 style={{
                marginTop: 0,
                fontFamily: "Georgia, serif"
              }}>
                ✓ Request Submitted Successfully!
              </h3>

              <p>
                Your {submitted.requestType.toLowerCase()} request has been received.
              </p>

              <p><strong>Order:</strong> {submitted.orderNumber}</p>
              <p><strong>Product:</strong> {submitted.product}</p>
              <p><strong>Request:</strong> {submitted.requestType}</p>
              <p><strong>Reason:</strong> {submitted.reason}</p>

              <p>
                Our customer support team will review your request.
              </p>

              <small>
                Demo only: This form does not send a real request to a server.
              </small>
            </div>
          )}
        </form>
      </div>

      {/* HELP SECTION */}

      <div style={{
        maxWidth: "1100px",
        margin: "45px auto 0",
        padding: "30px",
        background: "#f7e8e5",
        borderRadius: "14px",
        textAlign: "center"
      }}>
        <h2 style={{ fontFamily: "Georgia, serif" }}>
          Need Help With a Return?
        </h2>

        <p style={{
          color: "#806b66",
          lineHeight: "1.8"
        }}>
          Our customer support team is ready to help with your return or exchange enquiries.
        </p>

        <Link to="/" style={{
          display: "inline-block",
          marginTop: "15px",
          background: "#bd5968",
          color: "white",
          padding: "13px 28px",
          borderRadius: "30px",
          textDecoration: "none"
        }}>
          Back to Home →
        </Link>
      </div>

    </main>
  );
}

export default Returns;
