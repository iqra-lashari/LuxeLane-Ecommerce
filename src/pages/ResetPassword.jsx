
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import "../App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function ResetPassword() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (!token) {
      setMessage("Invalid or missing reset link.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    if (
      password.length < 8 ||
      new TextEncoder().encode(password).length > 72
    ) {
      setMessage("Password must be at least 8 characters and no more than 72 bytes.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `${API_URL}/api/auth/reset-password`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            token,
            password,
            confirmPassword,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password reset failed.");
      }

      setSuccess(true);
      setMessage(data.message);
      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      setMessage(error.message || "Unable to reset password.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-card">

        <Link to="/login" className="auth-back">
          ← Back to Sign In
        </Link>

        <div className="auth-brand">
          <h1>LuxeLane</h1>
          <span>FASHION & LIFESTYLE</span>
        </div>

        <h2>Reset Your Password</h2>

        <p className="auth-subtitle">
          Create a new secure password for your LuxeLane account.
        </p>

        {!success && (
          <form onSubmit={handleSubmit}>

            <div className="auth-field">
              <label>New Password</label>

              <div className="auth-password">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <div className="auth-field">
              <label>Confirm New Password</label>

              <div className="auth-password">
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="Confirm new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  minLength={8}
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirm ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="auth-submit"
              disabled={isLoading}
            >
              {isLoading ? "Updating..." : "Reset Password"}
            </button>

          </form>
        )}

        {message && (
          <p className="auth-message" role="status">
            {message}
          </p>
        )}

        {success && (
          <button
            type="button"
            className="auth-submit"
            onClick={() => navigate("/login", { replace: true })}
          >
            Sign In Now
          </button>
        )}

        <p className="auth-footer">
          © 2026 LuxeLane. All rights reserved.
        </p>

      </section>
    </main>
  );
}

export default ResetPassword;
