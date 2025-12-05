// src/AuthContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { apiFetch } from "./api";

const AuthContext = createContext();

export function useAuth() {
  return useContext(AuthContext);
}

/**
 * AuthProvider fetches /api/auth/me on mount to populate the current user.
 * It exposes login, register and logout helpers that your UI can call.
 */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("chat_user");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);

  // Try to refresh / get current user on mount (cookies will be sent)
  useEffect(() => {
    let mounted = true;
    async function fetchMe() {
      try {
        setLoading(true);
        const res = await apiFetch("/api/auth/me"); // your server should expose this
        if (!mounted) return;
        setUser(res?.data?.user ?? null);
        if (res?.data?.user) localStorage.setItem("chat_user", JSON.stringify(res.data.user));
      } catch (err) {
        // no session
        setUser(null);
        localStorage.removeItem("chat_user");
      } finally {
        if (mounted) setLoading(false);
      }
    }
    fetchMe();
    return () => { mounted = false; };
  }, []);

  async function login({ email, password, rememberMe = false }) {
    // call your login API. cookies will be set by server; we will just read the user object
    const res = await apiFetch("/api/auth/login", {
      method: "POST",
      body: { email, password, rememberMe },
    });

    // res should contain { accessToken, user } per your server code
    const loggedUser = res?.data?.user ?? null;

    setUser(loggedUser);
    if (loggedUser) localStorage.setItem("chat_user", JSON.stringify(loggedUser));
    return res;
  }

  async function register({ name, email, password }) {
    // adapt to your userRegister shape: your server expects username, firstName, lastName, mobileNumber, etc.
    const names = (name || "").trim().split(" ");
    const firstName = names.shift() || "";
    const lastName = names.join(" ") || "";
    // for demo, mobileNumber & username are required in your API — you must collect them in UI or provide defaults
    // Here we throw if required fields missing from the UI
    // Adjust this to match your register API contract.
    const body = {
      username: (email.split("@")[0] || "").toLowerCase(),
      firstName,
      lastName,
      email,
      password,
      mobileNumber: "0000000000", // WARNING: replace with real input in production
    };

    const res = await apiFetch("/api/auth/register", {
      method: "POST",
      body,
    });

    // optionally auto-login after register (if your server returns tokens)
    const loggedUser = res?.data?.user ?? null;
    if (loggedUser) {
      setUser(loggedUser);
      localStorage.setItem("chat_user", JSON.stringify(loggedUser));
    }
    return res;
  }

  async function logout() {
    // call server to clear cookies
    try {
      await apiFetch("/api/auth/logout", { method: "POST" });
    } catch (e) { /* ignore */ }
    setUser(null);
    localStorage.removeItem("chat_user");
  }

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
