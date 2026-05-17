export default function Button({ text, variant = "primary", className = "" }) {
  const baseStyle =
    "px-6 py-3 rounded-full text-xs font-semibold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2";

  const variants = {
    primary:
      "bg-gradient-to-r from-[#FF7B72] to-[#E05A4E] text-white hover:opacity-90 shadow-sm",
    secondary: "border border-black text-black hover:bg-black hover:text-white",
    text: "text-black hover:opacity-70 px-2 py-1",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`}>
      {text}
      {(variant === "primary" || text.toLowerCase().includes("explore")) && (
        <span className="text-sm font-light leading-none">↗</span>
      )}
    </button>
  );
}
