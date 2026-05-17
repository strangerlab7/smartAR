export default function About() {
  return (
    <section
      id="about"
      className="w-full max-w-360 mx-auto px-12 py-20 bg-white grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
    >
      {/* Left Column: Spotlight Graphic Panel */}
      <div className="lg:col-span-7 flex justify-center bg-[#F9F9F9] py-12 rounded-3xl border border-gray-100">
        <div className="w-85 h-105 bg-black rounded-2xl overflow-hidden relative shadow-xl flex items-center justify-center">
          {/* Model under a dramatic vignette / spotlight */}
          <img
            src="https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&q=80&w=500"
            alt="AI Scanning Concept"
            className="w-full h-full object-cover opacity-80 mix-blend-luminosity"
          />
          {/* Decorative AI visual element indicator */}
          <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-xl text-[10px] text-white font-mono tracking-widest text-center uppercase">
            CV ENGINE Active // 99.4% Acc
          </div>
        </div>
      </div>

      {/* Right Column: Narrative Text */}
      <div className="lg:col-span-5 space-y-6">
        <div className="space-y-2">
          <p className="text-[11px] font-bold tracking-widest text-[#E05A4E] uppercase">
            ABOUT — smartAr
          </p>
          <h2 className="text-3xl font-serif tracking-tight text-black uppercase">
            WHO WE ARE
          </h2>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed font-light tracking-wide space-y-4">
          At smartAr, we are redefining how physical apparel measurements come
          to life in the modern digital landscape. Our proprietary platform
          blends computer vision innovation with seamless file sharing
          architectures.
          <br />
          <br />
          We empower both style-focused creators and remote bespoke fashion
          resellers to lock in tailored precision instantly, beautifully, and
          entirely without the friction of traditional tape measurements or
          costly real-world errors.
        </p>
      </div>
    </section>
  );
}
