import React, { createContext, useContext, useReducer, useEffect } from "react";
import { Product } from "@/data/products";

// Types
export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

interface AppState {
  cart: CartItem[];
  user: User | null;
  isAuthenticated: boolean;
}

type AppAction =
  | { type: "ADD_TO_CART"; payload: Product }
  | { type: "REMOVE_FROM_CART"; payload: string }
  | { type: "UPDATE_QUANTITY"; payload: { productId: string; quantity: number } }
  | { type: "CLEAR_CART" }
  | { type: "LOGIN"; payload: User }
  | { type: "LOGOUT" }
  | { type: "LOAD_STATE"; payload: Partial<AppState> };

interface AppContextType extends AppState {
  dispatch: React.Dispatch<AppAction>;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  login: (email: string, password: string, name?: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  cartTotal: number;
  cartItemCount: number;
}

// Initial state
const initialState: AppState = {
  cart: [],
  user: null,
  isAuthenticated: false,
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingItem = state.cart.find(
        (item) => item.product.id === action.payload.id
      );
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map((item) =>
            item.product.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { product: action.payload, quantity: 1 }],
      };
    }
    case "REMOVE_FROM_CART":
      return {
        ...state,
        cart: state.cart.filter((item) => item.product.id !== action.payload),
      };
    case "UPDATE_QUANTITY":
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(
            (item) => item.product.id !== action.payload.productId
          ),
        };
      }
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.product.id === action.payload.productId
            ? { ...item, quantity: action.payload.quantity }
            : item
        ),
      };
    case "CLEAR_CART":
      return { ...state, cart: [] };
    case "LOGIN":
      return { ...state, user: action.payload, isAuthenticated: true };
    case "LOGOUT":
      return { ...state, user: null, isAuthenticated: false };
    case "LOAD_STATE":
      return { ...state, ...action.payload };
    default:
      return state;
  }
}

// Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider
export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedUser = localStorage.getItem("user");
    
    const loadedState: Partial<AppState> = {};
    
    if (savedCart) {
      try {
        loadedState.cart = JSON.parse(savedCart);
      } catch (e) {
        console.error("Failed to parse cart from localStorage");
      }
    }
    
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        loadedState.user = user;
        loadedState.isAuthenticated = true;
      } catch (e) {
        console.error("Failed to parse user from localStorage");
      }
    }
    
    if (Object.keys(loadedState).length > 0) {
      dispatch({ type: "LOAD_STATE", payload: loadedState });
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem("user", JSON.stringify(state.user));
    } else {
      localStorage.removeItem("user");
    }
  }, [state.user]);

  // Helper functions
  const addToCart = (product: Product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  const removeFromCart = (productId: string) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: productId });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    dispatch({ type: "UPDATE_QUANTITY", payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: "CLEAR_CART" });
  };

  const login = async (email: string, password: string, name?: string): Promise<boolean> => {
    // Mock authentication - in real app, this would call an API
    if (email && password) {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: name || email.split("@")[0],
        email,
      };
      dispatch({ type: "LOGIN", payload: user });
      return true;
    }
    return false;
  };

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    // Mock signup - in real app, this would call an API
    if (name && email && password) {
      const user: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
      };
      dispatch({ type: "LOGIN", payload: user });
      return true;
    }
    return false;
  };

  const logout = () => {
    dispatch({ type: "LOGOUT" });
  };

  const cartTotal = state.cart.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  const cartItemCount = state.cart.reduce(
    (count, item) => count + item.quantity,
    0
  );

  return (
    <AppContext.Provider
      value={{
        ...state,
        dispatch,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        login,
        signup,
        logout,
        cartTotal,
        cartItemCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
