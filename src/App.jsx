// src/App.jsx
import React from "react";
import AuthPage from "./Auth.jsx";
import { AuthProvider, useAuth } from "./AuthContext.jsx";
import { Crude } from "./Temp/Crude.jsx";
function AppRoutes() {
  const { login, register, user } = useAuth();

  async function onLogin({ email, password, rememberMe }) {
    try {
      const res = await login({ email, password, rememberMe });
      console.log("Logged in user:", res?.data?.user || res);
      // when logged in, your app can redirect to chat page
    } catch (err) {
      console.error("Login failed:", err);
      throw err; // rethrow so the UI can show error (AuthPage already catches errors)
    }
  }

  async function onRegister({ name, email, password }) {
    try {
      const res = await register({ name, email, password });
      console.log("Registered:", res?.data?.user || res);
    } catch (err) {
      console.error("Register failed:", err);
      throw err;
    }
  }

  return <AuthPage onLogin={onLogin} onRegister={onRegister} />;
}

export default function App() {
  return (
    // <AuthProvider>
    //   <AppRoutes />
    //   <Crude/>
    // </AuthProvider>
    <div>
      <Crude/>
    </div>
  );
}


// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import AuthPage from './Auth.jsx'
// function App() {
//   const [count, setCount] = useState(0)

//   function onLogin(obj){
//     console.log("onlogin is called:")
//   }
//   function onRegister(obj){
//     console.log("hello")
//   }

//   return (
//     <>
//     <AuthPage onLogin={onLogin} onRegister={onRegister}/>
//     </>
//   )
// }

// export default App
