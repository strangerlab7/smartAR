import Button from "../components/Button";

export default function CTA() {
  return (
    <section className="w-full max-w-360 mx-auto px-12 py-16 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border-t border-gray-100">
      {/* Left Column Art Image */}
      <div className="lg:col-span-4 h-87.5 rounded-2xl overflow-hidden bg-gray-50 shadow-sm">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=600"
          alt="Premium Atelier Interior"
          className="w-full h-full object-cover mix-blend-luminosity opacity-90"
        />
      </div>

      {/* Middle Column Text Content */}
      <div className="lg:col-span-5 flex flex-col justify-center space-y-6 lg:pl-4">
        <h2 className="text-3xl font-serif tracking-tight text-black uppercase leading-snug">
          Ready to Transform <br /> Your Fitting Flow?
        </h2>
        <p className="text-xs text-gray-400 font-light max-w-sm leading-relaxed">
          Join cutting-edge fashion brands, independent tailors, and clients
          worldwide optimizing apparel generation through clean computer vision.
        </p>
        <div className="pt-2">
          <Button text="Get Started" variant="primary" className="w-fit" />
        </div>
      </div>

      {/* Right Column Abstract Gradient Circle Graphic */}
      <div className="lg:col-span-3 flex justify-center lg:justify-end items-center">
        <div className="w-45 h-45 rounded-full bg-linear-to-tr from-[#FF7B72]/90 to-[#E05A4E]/90 shadow-xl relative animate-pulse duration-4000">
          <div className="absolute inset-0 rounded-full bg-white/5 backdrop-blur-sm m-4"></div>
        </div>
      </div>
    </section>
  );
}
