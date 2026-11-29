
import { Link } from "react-router-dom";

function Shipping() {
  const sections = [
    {
      icon: "📦",
      title: "Order Processing",
      text: "Your order details will be confirmed after successful placement."
    },
    {
      icon: "🚚",
      title: "Delivery Charges",
      text: "Any applicable shipping charges will be displayed at checkout."
    },
    {
      icon: "⏱️",
      title: "Delivery Estimates",
      text: "Estimated delivery information will be provided during checkout."
    },
    {
      icon: "📍",
      title: "Order Tracking",
      text: "Tracking information will be shared when available after dispatch."
    }
  ];

  return (
    <main style={{
      background: "#fffaf8",
      minHeight: "100vh",
      padding: "65px 7%",
      color: "#30201d"
    }}>
      <div style={{ textAlign: "center", marginBottom: "45px" }}>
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
          Shipping & Delivery
        </h1>

        <p style={{ color: "#806b66", lineHeight: "1.8" }}>
          Everything you need to know about receiving your order.
        </p>
      </div>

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
            <div style={{ fontSize: "35px", marginBottom: "18px" }}>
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

      <div style={{
        maxWidth: "1100px",
        margin: "45px auto 0",
        padding: "30px",
        background: "#f7e8e5",
        borderRadius: "14px",
        textAlign: "center"
      }}>
        <h2 style={{ fontFamily: "Georgia, serif" }}>
          Need Help With Your Delivery?
        </h2>

        <p style={{ color: "#806b66", lineHeight: "1.8" }}>
          Our customer support team is here to help with your order enquiries.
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

export default Shipping;
