import { Statistics } from "./Statistics";
import pilot from "../assets/pilot.png";

export const About = () => {
  return (
    <section
      id="about"
      className="bg-[#1e1e1e] border-b border-[#3e3e3e] container py-24 sm:py-32"
    >
      <div className="bg-[#252526] border-[#3e3e3e] border rounded-lg py-12">
        <div className="px-6 flex flex-col-reverse md:flex-row gap-8 md:gap-12">
          <img
            src={pilot}
            alt=""
            className="w-[300px] object-contain rounded-lg"
          />
          <div className="bg-green-0 flex flex-col justify-between">
            <div className="pb-6">
              <h2 className="text-3xl md:text-4xl font-bold font-mono text-[#d4d4d4]">
                <span className="text-[#569cd6]">function</span>{" "}
                <span className="text-[#4ec9b0]">About</span>
                <span className="text-[#d4d4d4]">()</span>{" "}
                <span className="text-[#d4d4d4]">{`{`}</span>
              </h2>
              <p className="text-xl text-[#858585] mt-4 font-mono">
                <span className="text-[#6a9955]">//</span>{" "}
                <span className="text-[#858585]">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</span>
              </p>
            </div>

            <Statistics />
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
