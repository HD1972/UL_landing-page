export const OurMission = () => {
  return (
    <section className="bg-[#1e1e1e] border-b border-[#3e3e3e] container py-24 sm:py-32">
      <div className="text-center">
        <h2 className="text-3xl md:text-4xl font-bold font-mono text-[#d4d4d4]">
          <span className="text-[#569cd6]">import</span>{" "}
          <span className="text-[#4ec9b0]">our_mission</span>{" "}
          <span className="text-[#d4d4d4]">=</span>{" "}
          <span className="text-[#ce9178]">"Become a builder"</span>
          <span className="text-[#d4d4d4]">;</span>
        </h2>

        <p className="text-xl text-[#858585] mt-4 mb-8 font-mono max-w-3xl mx-auto">
          <span className="text-[#6a9955]">//</span>{" "}
          <span className="text-[#858585]">
            To empower learners by teaching them how to code through hands-on building, 
            helping them reach their full potential and build their own frontier.
          </span>
        </p>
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

