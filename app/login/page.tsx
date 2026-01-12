"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    // TODO: connect with auth API
    if (formData.email === "test@glirk.com" && formData.password === "password") {
      router.push("/profile");
    } else {
      setError("Invalid email or password");
    }
  }

  return (
    <main className="mx-auto max-w-md px-6 py-12">
      <h1 className="mb-6 text-3xl font-bold text-center">Login</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && <p className="text-red-600">{error}</p>}

        <div>
          <label className="mb-2 block font-semibold" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            value={formData.password}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-[#d4af37] px-6 py-3 font-bold text-black hover:opacity-90"
        >
          Log In
        </button>
      </form>

      <p className="mt-6 text-center text-gray-600">
        Don’t have an account?{" "}
        <a href="/signup" className="text-[#d4af37] underline">
          Sign up here
        </a>
      </p>
    </main>
  );
}
