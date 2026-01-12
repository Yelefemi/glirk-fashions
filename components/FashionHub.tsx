import Link from "next/link";

export default function FashionHub() {
  return (
    <section className="bg-[#0f0f0f] py-24 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-12 md:grid-cols-2">
          
          {/* Text */}
          <div>
            <p className="mb-3 text-sm uppercase tracking-widest text-gray-400 transition group-hover:text-[#d4af37]">
              The GLIRK Fashion Hub
            </p>

            <h2 className="mb-6 text-4xl font-bold">
              Where Fashion Meets <span className="text-[#d4af37]">Craft & Tech</span>
            </h2>

            <p className="mb-6 text-gray-300 transition group-hover:text-[#d4af37]">
              Our Fashion Hub is a creative space where designers and tailors
              collaborate, fulfill custom orders, host workshops, and ensure
              quality control for every GLIRK piece.
            </p>

            <ul className="mb-8 space-y-3 text-sm text-gray-300 transition hover:text-[#d4af37]">
              <li>• In-house tailoring & quality assurance</li>
              <li>• Designer onboarding & training</li>
              <li>• Fashion workshops & events</li>
              <li>• Showroom for fittings & pickups</li>
            </ul>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/Fashion-Hub"
                className="rounded-full bg-[#d4af37] px-8 py-3 text-sm font-medium text-black hover:opacity-90"
              >
                Explore the Hub
              </Link>

              <Link
                href="/Designers/join"
                className="rounded-full border border-black px-8 py-3 text-sm font-medium text-white hover:bg-[#d4af37] hover:text-black hover:border-[#d4af37] transition"
              >
                Join as a Designer
              </Link>
            </div>
          </div>

          {/* Visual Placeholder */}
          <div className="relative h-[350px] rounded-3xl bg-gradient-to-br from-gray-700 to-gray-900 overflow-hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-40 h-40 bg-[#d4af37] rounded-full opacity-10 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-[#d4af37] rounded-full opacity-10 blur-3xl"></div>
            
            {/* Center content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="mb-4">
                <svg className="w-16 h-16 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
              </div>
              <p className="text-white font-semibold text-lg transition group-hover:text-[#d4af37]">Fashion Hub Visual</p>
              <p className="text-gray-200 text-sm mt-2 transition group-hover:text-[#d4af37]">Design, Create & Innovate</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
