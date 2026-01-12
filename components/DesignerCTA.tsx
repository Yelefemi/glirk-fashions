import Link from "next/link";

export default function DesignerCTA() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-3xl bg-white px-10 py-16 text-center md:px-20 border border-gray-200">
          <p className="mb-3 text-sm uppercase tracking-widest text-gray-500 transition hover:text-[#d4af37]">
            For Designers & Tailors
          </p>

          <h2 className="mb-6 text-4xl font-bold">
            Turn Your Craft into a <span className="text-[#d4af37]">Business</span>
          </h2>

          <p className="mx-auto mb-8 max-w-2xl text-gray-600 transition hover:text-[#d4af37]\">
            Join GLIRK to showcase your designs, receive verified orders,
            get paid securely, and grow with access to our Fashion Hub,
            tools, and community.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/Designers/join"
              className="rounded-full bg-black px-8 py-3 text-sm font-medium text-white hover:opacity-90"
            >
              Become a Designer
            </Link>

            <Link
              href="/Fashion-Hub"
              className="rounded-full border border-gray-400 px-8 py-3 text-sm font-medium hover:bg-black hover:text-white"
            >
              Visit Fashion Hub
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}