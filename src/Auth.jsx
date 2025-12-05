import React, { useState } from "react";

// Auth UI component for a chat app (React + Tailwind)
// Default export a single component that renders Login / Sign up UI
// Usage: import AuthPage from './ChatAuth_UI_React_Tailwind.jsx'

export default function AuthPage({ onLogin, onRegister }) {
  const [mode, setMode] = useState("login"); // 'login' or 'register'
  const [loading, setLoading] = useState(false);

  // common fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  function resetForm() {
    setEmail("");
    setPassword("");
    setName("");
    setConfirmPassword("");
    setError("");
    setShowPassword(false);
  }

  function switchMode(m) {
    setMode(m);
    resetForm();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    // basic client-side validation
    if (!email || !password) {
      setError("Please provide email and password.");
      return;
    }
    if (mode === "register" && (!name || !confirmPassword)) {
      setError("Please provide your name and confirm password.");
      return;
    }
    if (mode === "register" && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    // NOTE: This UI-only component DOES NOT call any real API by default.
    // The parent can supply onLogin / onRegister handlers to integrate later.
    try {
      if (mode === "login") {
        if (onLogin) {
          await onLogin({ email, password, rememberMe });
        } else {
          // simulate success
          await new Promise((r) => setTimeout(r, 700));
          console.log("Simulated login", { email, password, rememberMe });
        }
      } else {
        if (onRegister) {
          await onRegister({ name, email, password });
        } else {
          // simulate success
          await new Promise((r) => setTimeout(r, 800));
          console.log("Simulated register", { name, email });
        }
      }
    } catch (err) {
      console.error(err);
      setError(err?.message || "Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  }

  function handleOAuth(provider) {
    // For real integrations you would redirect to your backend OAuth endpoint.
    // e.g. window.location.href = `/auth/${provider}`
    alert(`Redirecting to ${provider} login (UI demo).`);
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* left: branding / illustration */}
        <div className="hidden md:flex flex-col items-center justify-center p-10 bg-gradient-to-br from-sky-500 to-indigo-600 text-white">
          <h2 className="text-3xl font-bold mb-4">ChatWave</h2>
          <p className="text-sm opacity-90 mb-6">
            A modern chat experience — fast, private, and delightful. Sign in to continue to your conversations.
          </p>
          <div className="w-full flex items-center justify-center">
            <div className="w-64 h-40 rounded-lg bg-white/10 flex items-center justify-center"> 
              <span className="text-white/80">Illustration</span>
            </div>
          </div>
        </div>

        {/* right: auth form */}
        <div className="p-8 md:p-10">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-semibold">{mode === "login" ? "Welcome back" : "Create an account"}</h3>
              <p className="text-sm text-gray-500">{mode === "login" ? "Sign in to continue to ChatWave." : "Sign up to start chatting."}</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => switchMode("login")}
                className={`px-3 cursor-pointer py-1 rounded-full text-sm ${mode === "login" ? "bg-white border" : "bg-transparent text-gray-500"}`}
              >
                Login
              </button>
              <button
                onClick={() => switchMode("register")}
                className={`px-3 py-1 cursor-pointer rounded-full text-sm ${mode === "register" ? "bg-white border" : "bg-transparent text-gray-500"}`}
              >
                Sign up
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium mb-1">Full name</label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bharat Yadav"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                type="email"
                className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Password</label>
              <div className="relative">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-gray-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <div>
                <label className="block text-sm font-medium mb-1">Confirm password</label>
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm password"
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-400"
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center text-sm">
                <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="mr-2" />
                Remember me
              </label>
              {mode === "login" && (
                <a href="#" className="text-sm text-sky-600 hover:underline">Forgot password?</a>
              )}
            </div>

            {error && <div className="text-sm text-red-600">{error}</div>}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-2 rounded-lg bg-sky-600 text-white font-medium disabled:opacity-60"
              >
                {loading ? (mode === "login" ? "Signing in..." : "Creating account...") : (mode === "login" ? "Sign in" : "Sign up")}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-gray-200" />
              <div className="text-xs text-gray-400">or continue with</div>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <button onClick={() => handleOAuth("google")} className="py-2 rounded-lg border text-sm">Google</button>
              <button onClick={() => handleOAuth("github")} className="py-2 rounded-lg border text-sm">GitHub</button>
            </div>

            <p className="text-xs text-gray-400 mt-3">By continuing you agree to our <a href="#" className="text-sky-600">Terms</a> and <a href="#" className="text-sky-600">Privacy Policy</a>.</p>
          </div>

          <div className="mt-6 text-center text-sm text-gray-500">
            {mode === "login" ? (
              <>
                Don’t have an account? <button onClick={() => switchMode("register")} className="text-sky-600 font-medium">Sign up</button>
              </>
            ) : (
              <>
                Already have an account? <button onClick={() => switchMode("login")} className="text-sky-600 font-medium">Sign in</button>
              </>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

/*
README (included in component file):

How to use (UI-only):
1. Create a Vite React project and install Tailwind CSS.
2. Copy this file as `ChatAuth_UI_React_Tailwind.jsx` inside `src/components/`.
3. Import and render <AuthPage onLogin={yourHandler} onRegister={yourHandler} /> in your app.

Notes for integration:
- onLogin({ email, password, rememberMe }) should call your backend `/auth/login` and handle storing tokens.
- onRegister({ name, email, password }) should call `/auth/register` and then usually log the user in.
- For OAuth, redirect to backend endpoints that handle the provider flow.

File structure suggestion:
src/
  components/
    ChatAuth_UI_React_Tailwind.jsx
  pages/
    ChatApp.jsx
  App.jsx

Styling: Tailwind classes are used. Adjust colors and spacing to match your brand.
*/
