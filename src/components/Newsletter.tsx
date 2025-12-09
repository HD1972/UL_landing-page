import { Button } from "./ui/button";
import { Input } from "./ui/input";

export const Newsletter = () => {
  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Subscribed!");
  };

  return (
    <section id="newsletter" className="bg-[#1e1e1e] border-b border-[#3e3e3e]">
      <hr className="w-11/12 mx-auto border-[#3e3e3e]" />

      <div className="container py-24 sm:py-32">
        <h3 className="text-center text-4xl md:text-5xl font-bold font-mono text-[#d4d4d4]">
          <span className="text-[#569cd6]">function</span>{" "}
          <span className="text-[#4ec9b0]">Newsletter</span>
          <span className="text-[#d4d4d4]">()</span>{" "}
          <span className="text-[#d4d4d4]">{`{`}</span>
        </h3>
        <p className="text-xl text-[#858585] text-center mt-4 mb-8 font-mono">
          <span className="text-[#6a9955]">//</span>{" "}
          <span className="text-[#858585]">We will send you the latest news and updates to keep you on track.</span>
        </p>

        <div className="font-mono text-sm text-center mb-4">
          <span className="text-[#569cd6]">const</span>{" "}
          <span className="text-[#4ec9b0]">handleSubscribe</span>{" "}
          <span className="text-[#d4d4d4]">=</span>{" "}
          <span className="text-[#569cd6]">(email)</span>{" "}
          <span className="text-[#d4d4d4]">=&gt;</span>{" "}
          <span className="text-[#d4d4d4]">{`{`}</span>
        </div>
        <form
          className="flex flex-col w-full md:flex-row md:w-6/12 lg:w-4/12 mx-auto gap-4 md:gap-2"
          onSubmit={handleSubmit}
        >
          <Input
            placeholder="const email = &quot;your@email.com&quot;;"
            className="bg-[#252526] border-[#3e3e3e] text-[#d4d4d4] font-mono"
            aria-label="email"
          />
          <Button className="bg-[#22c55e] hover:bg-[#16a34a] text-white font-mono">
            <span className="text-[#ce9178]">"Subscribe"</span>
          </Button>
        </form>
        <div className="font-mono text-sm text-center mt-4">
          <span className="text-[#d4d4d4]">{`};`}</span>
        </div>
      </div>

      <hr className="w-11/12 mx-auto border-[#3e3e3e]" />
    </section>
  );
};
