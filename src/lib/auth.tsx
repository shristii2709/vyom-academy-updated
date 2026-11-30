// src/lib/auth.tsx
// Auth context provider + useAuth hook.
// On mount, calls GET /api/auth/me to restore the session from the
// httpOnly cookie. Exposes { user, loading, login, register, logout, refresh }.

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode
} from "react";
import { api, type User } from "./api";

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (input: {
    name: string;
    email: string;
    password: string;
    role: "Student" | "Trainer";
    interest?: string;
  }) => Promise<User>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      const { user } = await api.me();
      setUser(user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function login(email: string, password: string) {
    const { user } = await api.login({ email, password });
    setUser(user);
    return user;
  }

  async function register(input: {
    name: string;
    email: string;
    password: string;
    role: "Student" | "Trainer";
    interest?: string;
  }) {
    const { user } = await api.register(input);
    setUser(user);
    return user;
  }

  async function logout() {
    try {
      await api.logout();
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
