import Footer from "@/components/Footer";

export default function DesignersPage() {
  return (
    <>
      <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="mb-6 text-4xl font-bold text-center">Become a Designer</h1>
      <p className="mb-10 max-w-3xl mx-auto text-center text-gray-600 transition hover:text-[#d4af37]">
        Join the GLIRK Fashion community and showcase your unique designs to a growing audience.
      </p>

      {/* Designer Benefits */}
      <section className="space-y-12 mb-16">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="rounded-lg border border-gray-200 p-8">
            <div className="mb-4 text-4xl">🎨</div>
            <h2 className="mb-3 text-2xl font-semibold">Creative Freedom</h2>
            <p className="text-gray-600 transition hover:text-[#d4af37]">
              Design modest, elegant pieces your way. We support your vision and provide resources.
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-8">
            <div className="mb-4 text-4xl">💰</div>
            <h2 className="mb-3 text-2xl font-semibold">Fair Compensation</h2>
            <p className="text-gray-600 transition hover:text-[#d4af37]">
              Earn competitive rates on every design sold. We believe in rewarding great work.
            </p>
          </div>

          <div className="rounded-lg border border-gray-200 p-8">
            <div className="mb-4 text-4xl">🤝</div>
            <h2 className="mb-3 text-2xl font-semibold">Community Support</h2>
            <p className="text-gray-600 transition hover:text-[#d4af37]">
              Connect with other designers, attend workshops, and grow together at the Fashion Hub.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <div className="text-center">
        <a
          href="/Designers/join"
          className="inline-block rounded-full bg-[#d4af37] text-black px-8 py-3 font-bold transition hover:opacity-90"
        >
          Start Your Journey
        </a>
      </div>
    </main>
    <Footer />
  </>
  );
}
