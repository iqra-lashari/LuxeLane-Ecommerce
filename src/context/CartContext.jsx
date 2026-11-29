
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  useCallback,
} from "react";

import { useAuth } from "./AuthContext";

const CartContext = createContext();

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

function readStorage(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const { token, isAuthenticated } = useAuth();

  const [guestCart, setGuestCart] = useState(() =>
    readStorage("luxelane-cart")
  );

  const [serverCart, setServerCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(false);
  const [cartError, setCartError] = useState("");

 const [guestWishlist, setGuestWishlist] = useState(() =>
  readStorage("luxelane-wishlist")
);

const [serverWishlist, setServerWishlist] = useState([]);

const wishlistQueueRef = useRef(Promise.resolve());

const wishlistItems = isAuthenticated
  ? serverWishlist
  : guestWishlist;

  const activeToken = isAuthenticated ? token : null;

  const sessionRef = useRef(activeToken);
  sessionRef.current = activeToken;

  const queueRef = useRef(Promise.resolve());

  const cartItems = isAuthenticated
    ? serverCart
    : guestCart;

  // ========================================
  // LOCAL STORAGE SYNCHRONIZATION
  // ========================================

  useEffect(() => {
    localStorage.setItem(
      "luxelane-cart",
      JSON.stringify(guestCart)
    );
  }, [guestCart]);

useEffect(() => {
  localStorage.setItem(
    "luxelane-wishlist",
    JSON.stringify(guestWishlist)
  );
}, [guestWishlist]);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "luxelane-cart") {
        setGuestCart(readStorage("luxelane-cart"));
      }

      if (event.key === "luxelane-wishlist") {
      setGuestWishlist(readStorage("luxelane-wishlist"));
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // ========================================
  // BACKEND CART REQUEST
  // ========================================

  const cartRequest = useCallback(
    async (path = "", method = "GET", body) => {
      if (!activeToken) {
        throw new Error("Please sign in first.");
      }

      const response = await fetch(
        `${API_URL}/api/cart${path}`,
        {
          method,
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${activeToken}`,
          },
          body:
            body !== undefined
              ? JSON.stringify(body)
              : undefined,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Cart request failed."
        );
      }

      return data;
    },
    [activeToken]
  );

  // ========================================
  // LOAD CUSTOMER CART
  // ========================================

  const fetchCart = useCallback(async () => {
    if (!activeToken) return;

    const data = await cartRequest();

    const items = (data.items || []).map((item) => ({
      ...item,
      id: Number(item.product_id),
      price: Number(item.price),
      quantity: Number(item.quantity),
      stock: Number(item.stock),
    }));

    if (sessionRef.current === activeToken) {
      setServerCart(items);
    }

    return items;
  }, [activeToken, cartRequest]);

  useEffect(() => {
    let cancelled = false;

    setServerCart([]);
    setCartError("");

    if (!activeToken) {
      setCartLoading(false);
      return;
    }

    setCartLoading(true);

    const load = queueRef.current
      .catch(() => {})
      .then(async () => {
        if (!cancelled && sessionRef.current === activeToken) {
          await fetchCart();
        }
      });

    queueRef.current = load.catch(() => {});

    load
      .catch((error) => {
        if (!cancelled) {
          setCartError(error.message);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCartLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeToken, fetchCart]);

  // ========================================
  // CART MUTATION HANDLER
  // ========================================

  const runCartAction = (action) => {
    const task = queueRef.current
      .catch(() => {})
      .then(async () => {
        if (sessionRef.current !== activeToken) {
          return false;
        }

        setCartError("");

        try {
          await action();
          await fetchCart();
          return true;
        } catch (error) {
          if (sessionRef.current === activeToken) {
            setCartError(error.message);
            window.alert(error.message);
          }

          return false;
        }
      });

    queueRef.current = task.catch(() => {});

    return task;
  };

  // ========================================
  // ADD TO CART
  // ========================================

  const addToCart = (product, quantity = 1) => {
    const id = Number(product.id);

    const safeQuantity = Math.max(
      1,
      Math.floor(Number(quantity) || 1)
    );

    if (isAuthenticated) {
      return runCartAction(() =>
        cartRequest("", "POST", {
          productId: id,
          quantity: safeQuantity,
        })
      );
    }

    setGuestCart((previous) => {
      const existing = previous.find(
        (item) => Number(item.id) === id
      );

      const requestedQuantity =
        Number(existing?.quantity || 0) + safeQuantity;

      const stock =
        product.stock !== undefined &&
        product.stock !== null
          ? Number(product.stock)
          : Infinity;

      if (requestedQuantity > stock) {
        return previous;
      }

      return existing
        ? previous.map((item) =>
            Number(item.id) === id
              ? {
                  ...item,
                  quantity: requestedQuantity,
                }
              : item
          )
        : [
            ...previous,
            {
              ...product,
              id,
              price: Number(product.price),
              quantity: safeQuantity,
            },
          ];
    });
  };

  // ========================================
  // REMOVE PRODUCT
  // ========================================

  const removeFromCart = (id) => {
    id = Number(id);

    if (isAuthenticated) {
      return runCartAction(() =>
        cartRequest(`/${id}`, "DELETE")
      );
    }

    setGuestCart((previous) =>
      previous.filter((item) => Number(item.id) !== id)
    );
  };

  // ========================================
  // UPDATE QUANTITY
  // ========================================

  const updateQuantity = (id, quantity) => {
    id = Number(id);
    quantity = Math.floor(Number(quantity));

    if (!Number.isFinite(quantity)) return;

    if (quantity <= 0) {
      return removeFromCart(id);
    }

    if (isAuthenticated) {
      return runCartAction(() =>
        cartRequest(`/${id}`, "PUT", {
          quantity,
        })
      );
    }

    setGuestCart((previous) =>
      previous.map((item) => {
        if (Number(item.id) !== id) return item;

        const stock =
          item.stock !== undefined && item.stock !== null
            ? Number(item.stock)
            : Infinity;

        if (quantity > stock) return item;

        return { ...item, quantity };
      })
    );
  };

  // ========================================
  // CLEAR CART
  // ========================================

  const clearCart = () => {
    if (isAuthenticated) {
      return runCartAction(() =>
        cartRequest("", "DELETE")
      );
    }

    setGuestCart([]);
  };

  // ========================================
  // EXISTING WISHLIST FUNCTIONALITY
  // ========================================

  
// ========================================
// WISHLIST BACKEND INTEGRATION
// ========================================

const wishlistRequest = useCallback(
  async (path = "", method = "GET", body) => {
    if (!activeToken) {
      throw new Error("Please sign in first.");
    }

    const response = await fetch(
      `${API_URL}/api/wishlist${path}`,
      {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${activeToken}`,
        },
        body:
          body !== undefined
            ? JSON.stringify(body)
            : undefined,
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Wishlist request failed."
      );
    }

    return data;
  },
  [activeToken]
);

// LOAD CUSTOMER WISHLIST

const fetchWishlist = useCallback(async () => {
  if (!activeToken) return [];

  const data = await wishlistRequest();

  const items = (data.items || []).map((item) => ({
    ...item,
    id: Number(item.id),
    price: Number(item.price),
    stock: Number(item.stock),
  }));

  if (sessionRef.current === activeToken) {
    setServerWishlist(items);
  }

  return items;
}, [activeToken, wishlistRequest]);

useEffect(() => {
  setServerWishlist([]);

  if (!activeToken) return;

  let cancelled = false;

  const task = wishlistQueueRef.current
    .catch(() => {})
    .then(async () => {
      if (
        !cancelled &&
        sessionRef.current === activeToken
      ) {
        await fetchWishlist();
      }
    });

  wishlistQueueRef.current = task.catch(() => {});

  task.catch((error) => {
    if (!cancelled) {
      console.error("Wishlist loading error:", error.message);
    }
  });

  return () => {
    cancelled = true;
  };
}, [activeToken, fetchWishlist]);

// WISHLIST ACTION HANDLER

const runWishlistAction = (action) => {
  const task = wishlistQueueRef.current
    .catch(() => {})
    .then(async () => {
      if (sessionRef.current !== activeToken) {
        return false;
      }

      try {
        await action();
        await fetchWishlist();
        return true;
      } catch (error) {
        if (sessionRef.current === activeToken) {
          window.alert(error.message);
        }

        return false;
      }
    });

  wishlistQueueRef.current = task.catch(() => {});

  return task;
};

// TOGGLE WISHLIST

const toggleWishlist = (product) => {
  const id = Number(product.id);

  if (isAuthenticated) {
    return runWishlistAction(async () => {
      const currentItems = await fetchWishlist();

      const exists = currentItems.some(
        (item) => Number(item.id) === id
      );

      if (exists) {
        await wishlistRequest(`/${id}`, "DELETE");
      } else {
        await wishlistRequest("", "POST", {
          productId: id,
        });
      }
    });
  }

  setGuestWishlist((previous) => {
    const exists = previous.some(
      (item) => Number(item.id) === id
    );

    return exists
      ? previous.filter(
          (item) => Number(item.id) !== id
        )
      : [...previous, product];
  });
};

// REMOVE FROM WISHLIST

const removeFromWishlist = (id) => {
  id = Number(id);

  if (isAuthenticated) {
    return runWishlistAction(() =>
      wishlistRequest(`/${id}`, "DELETE")
    );
  }

  setGuestWishlist((previous) =>
    previous.filter(
      (item) => Number(item.id) !== id
    )
  );
};


  // ========================================
  // CART CALCULATIONS
  // ========================================

  const cartCount = cartItems.reduce(
    (total, item) => total + Number(item.quantity),
    0
  );

  const cartTotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        cartLoading,
        cartError,
        wishlistItems,
        toggleWishlist,
        removeFromWishlist,
        refreshCart: fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
