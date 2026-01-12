"use client";

import { useState } from "react";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: Hook with backend/email service later
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-12 text-center">
        <h1 className="mb-4 text-3xl font-bold">Thank you for reaching out!</h1>
        <p>We appreciate your message and will get back to you shortly.</p>
      </main>
    );
  }

  return (
    <>
      <main className="mx-auto max-w-3xl px-6 py-12">
      <h1 className="mb-6 text-4xl font-bold text-center">Contact Us</h1>
      <p className="mb-10 text-center text-gray-600 transition hover:text-[#d4af37]">
        Have questions or feedback? Send us a message and we'll respond ASAP.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="mb-2 block font-semibold" htmlFor="name">
            Name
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
          <label className="mb-2 block font-semibold" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={formData.message}
            onChange={handleChange}
            className="w-full rounded border px-4 py-2"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded bg-[#d4af37] px-6 py-3 font-bold text-black hover:opacity-90"
        >
          Send Message
        </button>
      </form>

      <section className="mt-12 border-t pt-8 text-center text-gray-700 transition hover:text-[#d4af37]">
        <p>Or reach us directly at:</p>
        <p className="mt-2 font-semibold text-gray-700 transition hover:text-[#d4af37]\">+234 800 123 4567</p>
        <p className="mt-1 font-semibold text-gray-700 transition hover:text-[#d4af37]\">info@glirkfashion.com</p>
        <p className="mt-1 text-gray-700 transition hover:text-[#d4af37]\">123 GLIRK Fashion St., Lagos, Nigeria</p>
      </section>
    </main>
    <Footer />
    </>
  );
}
