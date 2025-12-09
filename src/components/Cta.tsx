import { Button } from "./ui/button";

export const Cta = () => {
  return (
    <section
      id="cta"
      className="bg-[#252526] border-y border-[#3e3e3e] py-16 my-24 sm:my-32"
    >
      <div className="container">
        <div className="max-w-4xl mx-auto font-mono text-left">
          <h2 className="text-3xl md:text-4xl font-bold text-[#d4d4d4] mb-4">
            <span className="text-[#569cd6]">const</span>{" "}
            <span className="text-[#4ec9b0]">cta</span>{" "}
            <span className="text-[#d4d4d4]">=</span>{" "}
            <span className="text-[#ce9178]">"All Your Ideas & Concepts In One Interface"</span>
            <span className="text-[#d4d4d4]">;</span>
          </h2>
          <div className="text-lg text-[#858585] space-y-2 mb-8">
            <div>
              <span className="text-[#6a9955]">//</span>{" "}
              <span className="text-[#858585]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Eaque, beatae.</span>
            </div>
            <div className="pl-4">
              <span className="text-[#6a9955]">//</span>{" "}
              <span className="text-[#858585]">Ipsa tempore ipsum iste quibusdam illum ducimus eos. Quasi, sed!</span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-start-2">
          <div className="font-mono text-sm">
            <span className="text-[#569cd6]">const</span>{" "}
            <span className="text-[#4ec9b0]">handleRequest</span>{" "}
            <span className="text-[#d4d4d4]">=</span>{" "}
            <span className="text-[#569cd6]">()</span>{" "}
            <span className="text-[#d4d4d4]">=&gt;</span>{" "}
            <span className="text-[#d4d4d4]">{`{`}</span>
          </div>
          <Button className="w-full md:mr-4 md:w-auto bg-[#22c55e] hover:bg-[#16a34a] text-white font-mono ml-8">
            <span className="text-[#ce9178]">"Request a Demo"</span>
          </Button>
          <div className="font-mono text-sm">
            <span className="text-[#d4d4d4]">{`};`}</span>
          </div>
          <div className="font-mono text-sm mt-4">
            <span className="text-[#569cd6]">const</span>{" "}
            <span className="text-[#4ec9b0]">handleView</span>{" "}
            <span className="text-[#d4d4d4]">=</span>{" "}
            <span className="text-[#569cd6]">()</span>{" "}
            <span className="text-[#d4d4d4]">=&gt;</span>{" "}
            <span className="text-[#d4d4d4]">{`{`}</span>
          </div>
          <Button
            variant="outline"
            className="w-full md:w-auto border-[#3e3e3e] text-[#d4d4d4] hover:bg-[#2d2d2d] font-mono ml-8"
          >
            <span className="text-[#ce9178]">"View all features"</span>
          </Button>
          <div className="font-mono text-sm">
            <span className="text-[#d4d4d4]">{`};`}</span>
          </div>
        </div>
      </div>
      {/* Section separator */}
      <div className="border-t border-[#3e3e3e] mt-8">
        <div className="container">
          <div className="h-px bg-[#3e3e3e]"></div>
        </div>
      </div>
    </section>
  );
};
