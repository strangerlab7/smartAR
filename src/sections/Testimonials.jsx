export default function Testimonials() {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-12 py-24 bg-white grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      {/* Left Column Text Setup */}
      <div className="lg:col-span-5 space-y-4">
        <h2 className="text-2xl font-serif tracking-tight text-black uppercase">
          STORIES FROM <br />
          OUR{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF7B72] to-[#E05A4E] font-sans font-medium">
            STYLEMAKERS
          </span>
        </h2>
        <p className="text-xs text-gray-400 font-light max-w-xs leading-relaxed">
          Trusted by atelier professionals across regions—hear how our early
          adopters handle physical absence with precision.
        </p>
      </div>

      {/* Right Column Testimonial Card */}
      <div className="lg:col-span-7 bg-[#F9F9F9] p-10 rounded-3xl border border-gray-100 relative flex flex-col md:flex-row items-center gap-8">
        <div className="w-[120px] h-[160px] rounded-xl overflow-hidden bg-gray-200 shrink-0 shadow-sm">
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400"
            alt="User Portrait"
            className="w-full h-full object-cover grayscale"
          />
        </div>
        <div className="space-y-4 relative">
          <span className="text-4xl font-serif text-[#FF7B72] absolute -top-4 -left-2 opacity-30">
            “
          </span>
          <p className="text-xs text-gray-600 leading-relaxed font-light tracking-wide pt-4">
            "Integrating smartAr completely streamlined my remote bespoke
            pipeline. Clients no longer send faulty values. Every dimension maps
            directly to the cutting bench with pinpoint precision."
          </p>
          <div>
            <h4 className="text-[11px] font-bold tracking-widest uppercase text-black">
              — Idris Metrel
            </h4>
            <p className="text-[9px] font-mono tracking-wider text-gray-400 uppercase">
              Bespoke Designer, Lagos
            </p>
          </div>
        </div>

        {/* Carousel Slider Controls UI Elements */}
        <div className="absolute bottom-6 right-8 flex items-center gap-6">
          <div className="flex gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E05A4E]"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-200"></span>
            <span className="w-1.5 h-1.5 rounded-full bg-gray-200"></span>
          </div>
          <div className="flex gap-2">
            <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-xs hover:border-black transition-colors">
              ←
            </button>
            <button className="w-7 h-7 rounded-full border border-gray-200 bg-black text-white flex items-center justify-center text-xs hover:opacity-80 transition-opacity">
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
