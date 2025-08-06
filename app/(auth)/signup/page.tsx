"use client";
import { useState } from "react";
import { SignUpAction } from "./action";

export default function SignupPage() {
  const [user, setUser] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");

  function handlePasswordChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setUser((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name === "confirmPassword" && value !== user.password) {
      setMessage("Passwords do not match");
    } else {
      setMessage("");
    }
  }

  return (
    <div className="font-sans grid  items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <form action={SignUpAction} className="flex flex-col gap-4">
        <h2>Sign Up</h2>
        <div>
          <label htmlFor="username">Username</label>
          <input
            type="text"
            id="username"
            name="username"
            className="border p-2 rounded w-full"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
          />
        </div>
        <div>
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            className="border p-2 rounded w-full"
            value={user.password}
            onChange={handlePasswordChange}
          />
        </div>
        <div>
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            className="border p-2 rounded w-full"
            value={user.confirmPassword}
            onChange={handlePasswordChange}
          />
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Sign Up
        </button>
        {message && <div className="text-red-600 text-sm">{message}</div>}
      </form>
    </div>
  );
}
