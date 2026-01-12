import Footer from "@/components/Footer";

function FashionHubPage() {
  return (
    <>
      <main className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-6">
        <h1 className="mb-6 text-4xl font-bold text-center text-black">The GLIRK Fashion Hub</h1>
        <p className="mb-10 max-w-3xl mx-auto text-center text-gray-600 transition hover:text-[#d4af37]">
          Our Fashion Hub is the heartbeat of GLIRK — a unique space where creativity,
          craftsmanship, and technology meet to bring you elegant, modest fashion.
        </p>

        {/* Images / Gallery */}
        <section className="mb-12 grid gap-6 md:grid-cols-3">
          <img
            src="/fashion-hub/hub1.jpg"
            alt="Fashion Hub Workspace"
            className="rounded-lg object-cover"
            height={300}
            width={400}
          />
          <img
            src="/fashion-hub/hub2.jpg"
            alt="Tailoring Workshop"
            className="rounded-lg object-cover"
            height={300}
            width={400}
          />
          <img
            src="/fashion-hub/hub3.jpg"
            alt="Designer Collaboration"
            className="rounded-lg object-cover"
            height={300}
            width={400}
          />
        </section>

        {/* Description and Features */}
        <section className="space-y-8">
          <div className="border-2 border-[#d4af37] rounded-xl p-6">
            <h2 className="mb-3 text-2xl font-semibold text-black">Our Mission</h2>
            <p className="text-gray-700 transition hover:text-[#d4af37]">
              To empower designers and tailors by providing a dedicated space for collaboration,
              learning, and craftsmanship — ensuring quality and uniqueness in every GLIRK product.
            </p>
          </div>

          <div className="border-2 border-[#d4af37] rounded-xl p-6">
            <h2 className="mb-3 text-2xl font-semibold text-black">What We Offer</h2>
            <ul className="list-disc list-inside text-gray-700 transition hover:text-[#d4af37]">
              <li>In-house tailoring and quality assurance</li>
              <li>Designer training and onboarding programs</li>
              <li>Workshops on fashion design, textiles, and tech integration</li>
              <li>Showroom for fittings, pickups, and special events</li>
              <li>Community events and networking opportunities</li>
            </ul>
          </div>

          <div className="border-2 border-[#d4af37] rounded-xl p-6">
            <h2 className="mb-3 text-2xl font-semibold text-black">Visit Us</h2>
            <p className="text-gray-700 transition hover:text-[#d4af37]">
              Our hub is located in Lagos, Nigeria, accessible to designers, customers, and fashion
              enthusiasts who want to experience GLIRK up close.
            </p>
            <address className="not-italic mt-2 text-gray-600 transition hover:text-[#d4af37]">
              123 GLIRK Fashion St., Lagos, Nigeria
            </address>
          </div>
        </section>
      </div>
    </main>
    </>
  );
}

function FashionHubPageWithFooter() {
  return (
    <>
      <FashionHubPage />
      <Footer />
    </>
  );
}

export default FashionHubPageWithFooter;
