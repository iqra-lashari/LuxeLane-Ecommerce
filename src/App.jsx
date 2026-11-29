
import FAQ from "./pages/FAQ";
import Cart from "./pages/Cart";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { Routes, Route, Navigate, Link } from "react-router-dom";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Wishlist from "./pages/Wishlist";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Shipping from "./pages/Shipping";
import Returns from "./pages/Returns";
import Tracking from "./pages/Tracking";
import Checkout from "./pages/Checkout";
import SizeGuide from "./pages/SizeGuide";
import About from "./pages/About";
import Sustainability from "./pages/Sustainability";
import Careers from "./pages/Careers";
import Press from "./pages/Press";
import Blog from "./pages/Blog";
import ResetPassword from "./pages/ResetPassword";
import Profile from "./pages/Profile";
import Orders from "./pages/Orders";

function Placeholder({ title }) {
  return (
    <div style={{ padding: "60px", textAlign: "center" }}>
      <h1>{title}</h1>
      <p>LuxeLane – Coming Soon</p>
      <Link to="/">Back to Home</Link>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Routes>

          {/* Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />

          {/* Shopping Pages */}
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<Orders />} />

          {/* Authentication Pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/profile" element={<Profile />} />

          {/* Customer Support Pages */}
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/tracking" element={<Tracking />} />
          <Route path="/size-guide" element={<SizeGuide />} />

          {/* Company Pages */}
          <Route path="/about" element={<About />} />
          <Route path="/sustainability" element={<Sustainability />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          <Route path="/blog" element={<Blog />} />

          {/* Fallback Route */}
          <Route path="*" element={<Navigate to="/" replace />} />

        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
