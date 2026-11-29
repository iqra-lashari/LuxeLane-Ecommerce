
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback
} from "react";

const AuthContext = createContext(null);

function getTokenExpiry(token) {
  try {
    const payload = token.split(".")[1];

    const decoded = JSON.parse(
      atob(
        payload
          .replace(/-/g, "+")
          .replace(/_/g, "/")
      )
    );

    const expiry = Number(decoded.exp) * 1000;

    return Number.isFinite(expiry) ? expiry : 0;

  } catch {
    return 0;
  }
}

function getStoredSession() {
  try {
    const stores = [sessionStorage, localStorage];

    for (const storage of stores) {
      const token = storage.getItem("luxelane_token");
      const rawUser = storage.getItem("luxelane_user");

      if (token && rawUser && getTokenExpiry(token) > Date.now()) {
        const user = JSON.parse(rawUser);

        if (user?.id) {
          return { user, token };
        }
      }

      storage.removeItem("luxelane_token");
      storage.removeItem("luxelane_user");
    }
  } catch {
    // Invalid stored session
  }

  return { user: null, token: null };
}

function clearStorage() {
  for (const storage of [localStorage, sessionStorage]) {
    storage.removeItem("luxelane_token");
    storage.removeItem("luxelane_user");
  }
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(getStoredSession);

  const { user, token } = session;

  const login = useCallback(
    (userData, authToken, remember = false) => {
      clearStorage();

      const storage = remember
        ? localStorage
        : sessionStorage;

      storage.setItem("luxelane_token", authToken);

      storage.setItem(
        "luxelane_user",
        JSON.stringify(userData)
      );

      setSession({
        user: userData,
        token: authToken
      });
    },
    []
  );

  const logout = useCallback(() => {
    clearStorage();

    setSession({
      user: null,
      token: null
    });
  }, []);

  useEffect(() => {
    if (!token) return;

    const remainingTime =
      getTokenExpiry(token) - Date.now();

    if (remainingTime <= 0) {
      logout();
      return;
    }

    const timer = setTimeout(
      logout,
      Math.min(remainingTime, 2147483647)
    );

    const checkExpiry = () => {
      if (getTokenExpiry(token) <= Date.now()) {
        logout();
      }
    };

    window.addEventListener("focus", checkExpiry);

    document.addEventListener(
      "visibilitychange",
      checkExpiry
    );

    return () => {
      clearTimeout(timer);

      window.removeEventListener(
        "focus",
        checkExpiry
      );

      document.removeEventListener(
        "visibilitychange",
        checkExpiry
      );
    };

  }, [token, logout]);

  const isAuthenticated = Boolean(
    user &&
    token &&
    getTokenExpiry(token) > Date.now()
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
