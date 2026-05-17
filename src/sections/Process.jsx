import Button from "../components/Button";

export default function Process() {
  const steps = [
    {
      num: "01",
      title: "Capture Scan",
      desc: "Position your device at a steady angle and perform a prompt full-length scan through our intuitive tracking interface.",
    },
    {
      num: "02",
      title: "AI Analysis",
      desc: "Our neural pipelines automatically extract accurate chest, waist, sleeve, and shoulder geometries securely.",
    },
    {
      num: "03",
      title: "Refine Profile",
      desc: "Review your detailed measurements dashboard on an intuitive 3D silhouette matrix and add personal fit preferences.",
    },
    {
      num: "04",
      title: "Export & Share",
      desc: "Instantly route a secure data profile directly to any global master tailor via standard data integration links.",
    },
  ];

  return (
    <section
      id="process"
      className="w-full max-w-360 mx-auto px-12 py-20 bg-[#F9F9F9] rounded-3xl my-6 border border-gray-100"
    >
      {/* Top Bar inside panel */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 gap-6">
        <div className="space-y-2">
          <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
            Simple Workflow
          </p>
          <h2 className="text-3xl font-serif tracking-tight text-black uppercase">
            4-Step{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF7B72] to-[#E05A4E] font-sans font-normal">
              Process
            </span>
          </h2>
        </div>
        <div>
          <Button
            text="Start Generating"
            variant="primary"
            className="text-[10px] px-5 py-2.5"
          />
        </div>
      </div>

      {/* Steps Row Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col justify-between p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 min-h-55"
          >
            <div>
              <span className="text-xs font-semibold font-mono tracking-widest text-gray-300 block mb-4">
                {step.num}
              </span>
              <h3 className="text-sm font-bold tracking-wider text-black uppercase mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed font-light">
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
