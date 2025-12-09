import { ChevronDown } from "lucide-react";

interface MissionStepProps {
  title: string;
  description: string;
}

const missionSteps: MissionStepProps[] = [
  {
    title: "Novice",
    description:
      "Start as a novice and learn the basics of coding.",
  },
  {
    title: "Learner",
    description:
      "Learn the basics of coding and build your own projects.",
  },
  {
    title: "Builder",
    description:
      "Build your own projects and reach your frontier.",
  },
];

export const Services = () => {
  return (
    <section className="bg-[#1e1e1e] border-b border-[#3e3e3e] container py-24 sm:py-32">
      <div className="max-w-4xl mx-auto font-mono text-left">
        <h2 className="text-3xl md:text-4xl font-bold text-[#d4d4d4] mb-4">
          <span className="text-[#569cd6]">const</span>{" "}
          <span className="text-[#4ec9b0]">ourMission</span>{" "}
          <span className="text-[#d4d4d4]">=</span>{" "}
          <span className="text-[#ce9178]">"Our Mission"</span>
          <span className="text-[#d4d4d4]">;</span>
        </h2>

        <div className="text-xl text-[#858585] mb-12">
          <span className="text-[#6a9955]">//</span>{" "}
          <span className="text-[#858585]">Our goal is to take you from learner to builder.</span>
        </div>

        {/* Vertical Flowchart */}
        <div className="flex flex-col items-center gap-6">
          {missionSteps.map(({ title, description }, index) => (
            <div key={title} className="flex flex-col items-center w-full">
              {/* Step Card */}
              <div className="bg-[#252526] border border-[#3e3e3e] rounded-lg p-6 w-full max-w-2xl">
                <div className="text-lg text-[#d4d4d4] mb-2">
                  <span className="text-[#569cd6]">import</span>{" "}
                  <span className="text-[#4ec9b0]">{title.toLowerCase().replace(/\s+/g, '')}</span>{" "}
                  <span className="text-[#d4d4d4]">=</span>{" "}
                  <span className="text-[#ce9178]">"{title}"</span>
                  <span className="text-[#d4d4d4]">;</span>
                </div>
                <div className="text-sm text-[#858585] pl-4">
                  <span className="text-[#6a9955]">//</span>{" "}
                  <span className="text-[#858585]">{description}</span>
                </div>
              </div>
              
              {/* Arrow pointing down */}
              {index < missionSteps.length - 1 && (
                <ChevronDown className="w-8 h-8 text-[#22c55e] my-2" />
              )}
            </div>
          ))}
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
