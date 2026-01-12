"use client";

import { useState } from "react";
import Footer from "@/components/Footer";

export default function DesignerOnboarding() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    experience: "",
    portfolio: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: connect with backend / API later
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <>
        <main className="mx-auto max-w-3xl px-6 py-12 text-center">
          <h1 className="mb-4 text-3xl font-bold">Thank you for joining GLIRK!</h1>
          <p>We've received your application and will get back to you soon.</p>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-6 text-4xl font-bold text-center">Join as a Designer</h1>
      <p className="mb-10 text-center text-gray-600 transition hover:text-[#d4af37]">
        Showcase your craft, get verified orders, and grow with GLIRK Fashion.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block font-semibold" htmlFor="name">
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold" htmlFor="email">
            Email Address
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
          <label className="mb-2 block font-semibold" htmlFor="phone">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold" htmlFor="experience">
            Experience / Skills
          </label>
          <textarea
            id="experience"
            name="experience"
            required
            value={formData.experience}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
            rows={4}
          />
        </div>

        <div>
          <label className="mb-2 block font-semibold" htmlFor="portfolio">
            Portfolio URL (optional)
          </label>
          <input
            id="portfolio"
            name="portfolio"
            type="url"
            value={formData.portfolio}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-[#d4af37] px-6 py-3 font-bold text-black hover:opacity-90"
        >
          Submit Application
        </button>
      </form>
    </main>
    <Footer />
    </>
  );
}
