import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Process from "./sections/Process";
import Testimonials from "./sections/Testimonials";
import CTA from "./sections/CTA";

function App() {
  return (
    <div className="min-h-screen bg-white text-black antialiased font-sans selection:bg-[#FF7B72]/30 selection:text-black">
      {/* Top Sticky/Floating Navigation bar */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-50">
        <Navbar />
      </header>

      {/* Homepage Main Content Stacking */}
      <main className="pb-24 space-y-4">
        <Hero />
        <About />
        <Process />
        <Testimonials />
        <CTA />
      </main>

      {/* Quick Minimalist Copyright Footer Footer */}
      <footer className="w-full max-w-[1440px] mx-auto px-12 py-8 border-t border-gray-50 text-center text-[10px] font-mono tracking-widest text-gray-400 uppercase">
        © {new Date().getFullYear()} smartAr Inc. All Dimensions Secured.
      </footer>
    </div>
  );
}

export default App;
