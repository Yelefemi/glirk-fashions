"use client";

import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function Checkout() {
  const { user } = useAuth();
  const { cartItems } = useCart();
  const router = useRouter();

  if (user === undefined) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="text-center py-12">
          <p className="text-white">Loading...</p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="max-w-md mx-auto rounded-lg border border-gray-300 p-8 bg-gray-900">
          <h1 className="mb-6 text-2xl font-bold text-white text-center">Login Required</h1>
          <p className="mb-6 text-center text-gray-300">
            Please log in or sign up to proceed with your order.
          </p>
          <div className="flex flex-col gap-4">
            <Link
              href="/auth/login"
              className="rounded bg-[#d4af37] text-black px-6 py-3 font-bold text-center transition hover:bg-white"
            >
              Login
            </Link>
            <Link
              href="/auth/signup"
              className="rounded border border-[#d4af37] text-[#d4af37] px-6 py-3 font-bold text-center transition hover:bg-[#d4af37] hover:text-black"
            >
              Sign Up
            </Link>
            <Link
              href="/Cart"
              className="rounded border border-gray-400 text-gray-300 px-6 py-3 font-bold text-center transition hover:border-[#d4af37] hover:text-[#d4af37]"
            >
              Back to Cart
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 2500;
const tax = Math.round(total * 0.075);
const totalAmount = total + shipping + tax;
const userEmail = user?.email;

async function handlePayment() {
  if (!userEmail) {
    alert("Please log in to continue");
    return;
  }

  try {
    const res = await fetch("/api/payment/initialize", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: userEmail,
        amount: totalAmount,
      }),
    });

    const data = await res.json();

    if (!res.ok || !data.paymentUrl) {
      throw new Error("Payment init failed");
    }

    window.location.href = data.paymentUrl;
  } catch (err) {
    alert("Payment failed. Please try again.");
  }
}


  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <h1 className="mb-8 text-3xl font-bold text-white">Checkout</h1>

      <div className="grid gap-8 md:grid-cols-3">
        {/* Order Summary */}
        <div className="md:col-span-2">
          {/* User Info */}
          <div className="mb-8 rounded-lg border border-gray-300 p-6 bg-gray-900">
            <h2 className="mb-4 text-xl font-bold text-[#d4af37]">Order as {user.name}</h2>
            <p className="text-gray-300 mb-4">{user.email}</p>
            <button
              onClick={() => {
                const confirmed = confirm("Are you sure you want to log out?");
                if (confirmed) {
                  // logout will be implemented in Navbar
                  router.push("/");
                }
              }}
              className="text-sm text-gray-400 transition hover:text-[#d4af37]"
            >
              Not {user.name}? Log out
            </button>
          </div>

          {/* Shipping Address */}
          <div className="mb-8 rounded-lg border border-gray-300 p-6 bg-gray-900">
            <h2 className="mb-6 text-xl font-bold text-white">Shipping Address</h2>
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="First Name"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
              <input
                type="text"
                placeholder="Street Address"
                className="w-full rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="City"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
                <input
                  type="text"
                  placeholder="State"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Postal Code"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
                <input
                  type="text"
                  placeholder="Country"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </form>
          </div>

          {/* Payment Method */}
          <div className="rounded-lg border border-gray-300 p-6 bg-gray-900">
            <h2 className="mb-6 text-xl font-bold text-white">Payment Method</h2>
            <form className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="Card Number"
                  className="w-full rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
              <input
                type="text"
                placeholder="Card Holder Name"
                className="w-full rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
              />
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="MM/YY"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
                <input
                  type="text"
                  placeholder="CVV"
                  className="rounded border border-gray-400 bg-black text-white px-4 py-2 focus:outline-none focus:border-[#d4af37]"
                />
              </div>
            </form>
          </div>
        </div>

        {/* Order Summary Sidebar */}
        <div className="rounded-lg border border-gray-300 p-6 bg-gray-900 h-fit">
          <h2 className="mb-6 text-xl font-bold text-white">Order Summary</h2>

          <div className="mb-6 max-h-64 space-y-4 overflow-y-auto">
            {cartItems.map((item) => (
              <div key={item.id} className="flex justify-between items-start border-b border-gray-700 pb-4">
                <div className="flex-1">
                  <p className="text-white font-semibold text-sm">{item.name}</p>
                  <p className="text-gray-400 text-xs">x {item.quantity}</p>
                </div>
                <p className="text-[#d4af37] font-bold text-sm">
                  ₦{(item.price * item.quantity).toLocaleString()}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-2 border-t border-gray-700 pt-4 mb-6">
            <div className="flex justify-between text-gray-300">
              <span>Subtotal</span>
              <span>₦{total.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Shipping</span>
              <span>₦2,500</span>
            </div>
            <div className="flex justify-between text-gray-300">
              <span>Tax</span>
              <span>₦{Math.round(total * 0.075).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-white font-bold text-lg border-t border-gray-700 pt-4">
              <span>Total</span>
              <span className="text-[#d4af37]">₦{(total + 2500 + Math.round(total * 0.075)).toLocaleString()}</span>
            </div>
          </div>

          <button
            className="w-full rounded bg-[#d4af37] text-black px-4 py-3 font-bold transition hover:bg-white"
           onClick={handlePayment}
          >
            Place Order
          </button>

          <Link
            href="/Cart"
            className="mt-4 block w-full rounded border border-gray-400 text-center text-gray-300 px-4 py-3 font-bold transition hover:border-[#d4af37] hover:text-[#d4af37]"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </main>
  );
}