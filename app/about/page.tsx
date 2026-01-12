"use client";

import Link from "next/link";

export default function About() {
  return (
    <main className="bg-black text-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 text-[#d4af37]">About GLIRK Fashion</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Where tradition meets elegance. We celebrate African fashion through timeless designs and premium quality.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-gray-700">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-[#d4af37]">Our Story</h2>
            <p className="text-gray-300 mb-4 leading-relaxed">
              GLIRK Fashion was founded with a vision to showcase the elegance and beauty of African fashion to the world. We believe that fashion is more than just clothing—it's a celebration of culture, identity, and pride.
            </p>
            <p className="text-gray-300 mb-4 leading-relaxed">
              What started as a passion project has evolved into a premier fashion destination for individuals who appreciate quality, style, and cultural heritage. Every piece in our collection tells a story of craftsmanship and dedication.
            </p>
            <p className="text-gray-300 leading-relaxed">
              Today, we continue to empower designers, celebrate traditions, and deliver exceptional fashion experiences to our valued customers across the globe.
            </p>
          </div>
          <div className="bg-gradient-to-br from-[#d4af37] to-[#a88a2e] rounded-lg p-1">
            <div className="bg-black rounded p-8 h-96 flex items-center justify-center">
              <p className="text-gray-500 text-center text-lg">Premium Fashion Collection</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Values */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-gray-700">
        <h2 className="text-4xl font-bold mb-12 text-center text-[#d4af37]">Our Mission & Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {/* Mission */}
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-700 hover:border-[#d4af37] transition">
            <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Our Mission</h3>
            <p className="text-gray-400">
              To provide exquisite, culturally-inspired fashion that empowers individuals to express their unique identity with confidence and pride.
            </p>
          </div>

          {/* Quality */}
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-700 hover:border-[#d4af37] transition">
            <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Premium Quality</h3>
            <p className="text-gray-400">
              Every garment is crafted with meticulous attention to detail, using only the finest materials and traditional techniques.
            </p>
          </div>

          {/* Heritage */}
          <div className="bg-gray-900 rounded-lg p-8 border border-gray-700 hover:border-[#d4af37] transition">
            <div className="w-12 h-12 bg-[#d4af37] rounded-full flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-white">Cultural Pride</h3>
            <p className="text-gray-400">
              We honor African heritage and celebrate the rich tapestry of traditions that inspire our designs and define our brand.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-gray-700">
        <h2 className="text-4xl font-bold mb-12 text-center text-[#d4af37]">Why Choose GLIRK</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#d4af37] text-black">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Authentic Designs</h3>
              <p className="mt-2 text-gray-400">
                Each collection is inspired by real African cultures and traditions, ensuring authenticity in every piece.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#d4af37] text-black">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Expert Craftsmanship</h3>
              <p className="mt-2 text-gray-400">
                Our artisans bring years of experience and dedication to creating garments that stand the test of time.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#d4af37] text-black">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Personalized Service</h3>
              <p className="mt-2 text-gray-400">
                We believe in building relationships with our customers and providing exceptional support every step of the way.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-[#d4af37] text-black">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Global Reach</h3>
              <p className="mt-2 text-gray-400">
                With customers worldwide, we've built a community of fashion enthusiasts who share our values and vision.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-gray-700">
        <h2 className="text-4xl font-bold mb-12 text-center text-[#d4af37]">Meet Our Leadership</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: "Amara Okafor", role: "Founder & Creative Director", bio: "Fashion visionary with 15+ years of experience in African fashion design." },
            { name: "Kwame Mensah", role: "Head of Operations", bio: "Expert logistics specialist ensuring seamless customer experiences globally." },
            { name: "Zainab Hassan", role: "Head of Design", bio: "Award-winning designer bringing cultural heritage to contemporary fashion." },
          ].map((member, idx) => (
            <div key={idx} className="bg-gray-900 rounded-lg overflow-hidden border border-gray-700 hover:border-[#d4af37] transition">
              <div className="bg-gradient-to-br from-[#d4af37] to-[#a88a2e] h-48 flex items-center justify-center">
                <div className="text-center text-black">
                  <div className="text-5xl font-bold">{member.name[0]}</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-1">{member.name}</h3>
                <p className="text-[#d4af37] text-sm mb-3">{member.role}</p>
                <p className="text-gray-400 text-sm">{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="mx-auto max-w-7xl px-6 py-20 border-t border-gray-700">
        <div className="bg-gradient-to-r from-[#d4af37] to-[#a88a2e] rounded-lg p-12 text-center">
          <h2 className="text-3xl font-bold text-black mb-4">Join the GLIRK Community</h2>
          <p className="text-black mb-8 max-w-2xl mx-auto">
            Experience the elegance of African fashion. Explore our collections and discover pieces that celebrate your unique style.
          </p>
          <Link
            href="/shop"
            className="inline-block bg-black text-[#d4af37] px-8 py-3 rounded-lg font-bold transition hover:bg-gray-900"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Contact Info */}
      <section className="mx-auto max-w-7xl px-6 py-16 border-t border-gray-700 text-center">
        <h2 className="text-2xl font-bold mb-8 text-white">Get in Touch</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-[#d4af37] mb-2">Email</h3>
            <p className="text-gray-400">hello@glirkfashion.com</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#d4af37] mb-2">Phone</h3>
            <p className="text-gray-400">+234 (0) 800 GLIRK 1</p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-[#d4af37] mb-2">Location</h3>
            <p className="text-gray-400">Lagos, Nigeria</p>
          </div>
        </div>
      </section>
    </main>
  );
}
