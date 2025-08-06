"use client";
import { useActionState, useState } from "react";
import { LoginAction } from "./action";
import Link from "next/link";

export function LoginForm() {
  const initialState = {
    success: false,
    message: "",
  };

  const [state, formAction] = useActionState(LoginAction, initialState);
  return (
    <form className="flex flex-col gap-4" action={formAction}>
      <h2 className="text-3xl">Login</h2>
      <label>
        Username:
        <input
          type="text"
          name="username"
          className="border p-2 rounded w-full"
        />
      </label>
      <label>
        Password:
        <input
          type="password"
          name="password"
          className="border p-2 rounded w-full"
        />
      </label>
      <button type="submit" className="bg-blue-500 text-white p-2 rounded">
        Login
      </button>
      <span>
        Don't have a account? <Link href="/auth/signup">Sign up</Link>
      </span>
      {state.message && (
        <div
          className={`text-sm ${
            state.success ? "text-green-600" : "text-red-600"
          }`}
        >
          {state.message}
        </div>
      )}
    </form>
  );
}
