"use client";

import { useState }
from "react";

export default function LoginPage() {

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  function handleLogin() {

    // FIXED ADMINS

    const admins = [
      {
        email:
          "admin1@gmail.com",
        password:
          "admin123",
      },

      {
        email:
          "admin2@gmail.com",
        password:
          "admin123",
      },
    ];

    const validAdmin =
      admins.find(
        (admin) =>
          admin.email === email &&
          admin.password ===
            password
      );

    if (!validAdmin) {

      alert(
        "Invalid credentials"
      );

      return;
    }

    localStorage.setItem(
      "admin-auth",
      "true"
    );

    window.location.href =
      "/dashboard";
  }

  return (

    <main className="min-h-screen flex items-center justify-center px-6">

      <div className="glass rounded-3xl p-10 w-full max-w-md">

        <h1 className="text-5xl font-black gold-text text-center">
          Admin Login
        </h1>

        <div className="mt-10 space-y-5">

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) =>
              setEmail(
                e.target.value
              )
            }
            className="w-full p-5 rounded-2xl bg-black/40 border border-yellow-500/20"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(
                e.target.value
              )
            }
            className="w-full p-5 rounded-2xl bg-black/40 border border-yellow-500/20"
          />

          <button
            onClick={handleLogin}
            className="gold-btn w-full py-5 rounded-2xl font-black"
          >
            Login
          </button>

        </div>

      </div>

    </main>
  );
}