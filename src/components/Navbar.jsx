import Button from "./Button";

export default function Navbar() {
  return (
    <nav className="w-full max-w-360 mx-auto px-12 py-6 flex justify-between items-center bg-white">
      {/* Logo */}
      <div className="text-lg font-bold tracking-tighter text-black flex items-center gap-1">
        <span className="text-[#E05A4E]">▪</span> smartAr
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-10 text-xs font-medium tracking-widest uppercase text-gray-600">
        <a
          href="#home"
          className="text-black hover:text-[#E05A4E] transition-colors"
        >
          Home
        </a>
        <a href="#process" className="hover:text-black transition-colors">
          How It Works
        </a>
        <a href="#about" className="hover:text-black transition-colors">
          Community
        </a>
      </div>

      {/* Action Button */}
      <div>
        <Button
          text="Login"
          variant="secondary"
          className="px-5 py-2 text-[10px]"
        />
      </div>
    </nav>
  );
}
