
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, CalendarDays, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function Profile() {
  const navigate = useNavigate();
  const { token, logout, isAuthenticated } = useAuth();

  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login", { replace: true });
      return;
    }

    const controller = new AbortController();

    const fetchProfile = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/auth/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            signal: controller.signal,
          }
        );

        if (response.status === 401 || response.status === 403) {
          logout();
          navigate("/login", { replace: true });
          return;
        }

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to load profile."
          );
        }

        setProfile(data.user || data.profile);

      } catch (error) {
        if (error.name !== "AbortError") {
          setMessage(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchProfile();

    return () => controller.abort();
  }, [token, isAuthenticated, navigate, logout]);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <main className="profile-page">
      <section className="profile-card">

        <Link to="/" className="profile-back">
          ← Back to Shopping
        </Link>

        <div className="profile-brand">
          <h1>LuxeLane</h1>
          <span>FASHION & LIFESTYLE</span>
        </div>

        <div className="profile-avatar">
          <UserRound size={40} />
        </div>

        <h2>My Account</h2>

        <p className="profile-subtitle">
          Manage your personal account information.
        </p>

        {isLoading && <p>Loading your profile...</p>}

        {message && (
          <p className="profile-message">{message}</p>
        )}

        {profile && (
          <div className="profile-details">

            <div className="profile-info">
              <UserRound size={21} />
              <div>
                <span>Full Name</span>
                <strong>{profile.name}</strong>
              </div>
            </div>

            <div className="profile-info">
              <Mail size={21} />
              <div>
                <span>Email Address</span>
                <strong>{profile.email}</strong>
              </div>
            </div>

            <div className="profile-info">
              <CalendarDays size={21} />
              <div>
                <span>Member Since</span>
                <strong>
                  {profile.created_at
                    ? new Date(profile.created_at).toLocaleDateString(
                        "en-GB",
                        {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        }
                      )
                    : "Not available"}
                </strong>
              </div>
            </div>

          </div>
        )}

<Link
  to="/orders"
  style={{
    display: "block",
    textAlign: "center",
    padding: "14px",
    marginBottom: "12px",
    border: "1px solid #b45165",
    borderRadius: "30px",
    color: "#b45165",
    textDecoration: "none",
    fontSize: "14px",
    fontWeight: "600"
  }}
>
  My Orders →
</Link>
        <button
          className="profile-logout"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          Sign Out
        </button>

        <p className="profile-footer">
          © 2026 LuxeLane. All rights reserved.
        </p>

      </section>
    </main>
  );
}

export default Profile;
