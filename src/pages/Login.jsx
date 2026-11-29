
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../App.css";
import { useAuth } from "../context/AuthContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [isRegister, setIsRegister] = useState(false);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    const form = new FormData(e.currentTarget);

    const email = form.get("email")?.trim();
    const password = form.get("password");
    const name = form.get("name")?.trim();
    const confirmPassword = form.get("confirmPassword");

    
if (isForgotPassword) {
  setIsLoading(true);
  setMessage("");

  try {
    const response = await fetch(
      `${API_URL}/api/auth/forgot-password`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Password reset request failed");
    }

    setMessage(data.message);

  } catch (error) {
    setMessage(error.message || "Something went wrong.");
  } finally {
    setIsLoading(false);
  }

  return;
}


    if (isRegister && password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    setIsLoading(true);
    setMessage("");

    try {
      const endpoint = isRegister
        ? "/api/auth/register"
        : "/api/auth/login";

      const payload = isRegister
        ? { name, email, password, confirmPassword }
        : { email, password };

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong.");
      }

      if (isRegister) {
        setMessage(
          "Account created successfully! Please sign in."
        );

        setIsRegister(false);
        setIsForgotPassword(false);
        e.currentTarget.reset();

        return;
      }

    // Store authentication details using AuthContext
const rememberMe = form.get("remember") === "on";

login(data.user, data.token, rememberMe);

      setMessage("Login successful! Redirecting...");

      navigate("/profile", { replace: true });

    } catch (error) {
      setMessage(
        error.message === "Failed to fetch"
          ? "Unable to connect to the server. Please try again."
          : error.message
      );

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth-page">

      <section className="auth-card">

        <Link to="/" className="auth-back">
          ← Back to Shopping
        </Link>

        <div className="auth-brand">
          <h1>LuxeLane</h1>
          <span>FASHION & LIFESTYLE</span>
        </div>

        <h2>
          {isForgotPassword
            ? "Reset Your Password"
            : isRegister
            ? "Create Your Account"
            : "Welcome Back"}
        </h2>

        <p className="auth-subtitle">
          {isForgotPassword
            ? "Enter your email address to request a password reset."
            : isRegister
            ? "Join LuxeLane and discover your style."
            : "Sign in to continue your shopping journey."}
        </p>

        <form onSubmit={handleSubmit}>

          {isRegister && (
            <div className="auth-field">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                required
                maxLength={100}
              />
            </div>
          )}

          <div className="auth-field">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              required
              maxLength={255}
            />
          </div>

          {!isForgotPassword && (
            <div className="auth-field">

              <label>Password</label>

              <div className="auth-password">

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Enter your password"
                  required
                  minLength={8}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>

              </div>
            </div>
          )}

          {isRegister && (
            <div className="auth-field">

              <label>Confirm Password</label>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                required
                minLength={8}
              />

            </div>
          )}

          {!isRegister && !isForgotPassword && (
            <div className="auth-options">

              <label>
                <input type="checkbox" name="remember" />
                Remember me
              </label>

              <button
                type="button"
                className="auth-forgot-link"
                onClick={() => {
                  setIsForgotPassword(true);
                  setIsRegister(false);
                  setMessage("");
                }}
              >
                Forgot Password?
              </button>

            </div>
          )}

          <button
            type="submit"
            className="auth-submit"
            disabled={isLoading}
          >
            {isLoading
              ? "Please wait..."
              : isForgotPassword
              ? "Send Reset Request"
              : isRegister
              ? "Create Account"
              : "Sign In"}
          </button>

          {message && (
            <p className="auth-message" role="status">
              {message}
            </p>
          )}

        </form>

        <div className="auth-switch">

          {isForgotPassword ? (
            <>
              Remembered your password?

              <button
                type="button"
                onClick={() => {
                  setIsForgotPassword(false);
                  setMessage("");
                }}
              >
                Back to Sign In
              </button>
            </>
          ) : isRegister ? (
            <>
              Already have an account?

              <button
                type="button"
                onClick={() => {
                  setIsRegister(false);
                  setMessage("");
                }}
              >
                Sign In
              </button>
            </>
          ) : (
            <>
              Don't have an account?

              <button
                type="button"
                onClick={() => {
                  setIsRegister(true);
                  setMessage("");
                }}
              >
                Create Account
              </button>
            </>
          )}

        </div>

        <p className="auth-footer">
          © 2026 LuxeLane. All rights reserved.
        </p>

      </section>

    </main>
  );
}

export default Login;
