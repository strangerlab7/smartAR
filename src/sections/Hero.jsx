import Button from "../components/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="w-full max-w-360 mx-auto px-12 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white"
    >
      {/* Left Column: Heading Text */}
      <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
        <h1 className="text-5xl md:text-6xl font-serif text-black leading-[1.1]">
          Perfect Fit <br />
          <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF7B72] to-[#E05A4E] italic font-sans font-light">
            with AI.
          </span>
        </h1>
        <p className="text-sm text-gray-500 font-light leading-relaxed max-w-sm tracking-wide">
          Instantly capture precise tailoring measurements from the comfort of
          your home using your smartphone camera. Elevate your bespoke wardrobe
          flawlessly.
        </p>
        <div className="pt-2">
          <Button text="Explore More" variant="primary" />
        </div>
      </div>

      {/* Right Column: Editorial Visual Grid */}
      <div className="lg:col-span-7 grid grid-cols-3 gap-4 items-end">
        {/* Panel 1 */}
        <div className="bg-gray-100 rounded-2xl overflow-hidden h-87.5 relative group shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&q=80&w=600"
            alt="Tailoring Fabric & Precision"
            className="w-full h-full object-cover grayscale mix-blend-multiply group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent"></div>
        </div>

        {/* Center Main Panel (Taller) */}
        <div className="bg-gray-50 rounded-2xl overflow-hidden h-112.5 relative group shadow-sm border border-gray-100">
          <img
            src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600"
            alt="Fitted Bespoke Suit"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
          {/* Conceptual CV Wireframe overlay placeholder */}
          <div className="absolute inset-0 border-2 border-dashed border-[#FF7B72]/30 m-4 rounded-xl pointer-events-none"></div>
        </div>

        {/* Panel 3 */}
        <div className="bg-gray-100 rounded-2xl overflow-hidden h-95 relative group shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1621072156002-e2fcc103e869?auto=format&fit=crop&q=80&w=600"
            alt="Measuring Scan Silhouette"
            className="w-full h-full object-cover grayscale group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent"></div>
        </div>
      </div>
    </section>
  );
}
