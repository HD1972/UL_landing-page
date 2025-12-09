import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Pen, Book, Rocket, Hammer } from "lucide-react";

interface FlowStepProps {
  step: number;
  title: string;
  description: string;
  icon: JSX.Element;
}

const flowSteps: FlowStepProps[] = [
  {
    step: 1,
    title: "Start Learning",
    description: "Begin your journey as a learner",
    icon: <Pen className="w-6 h-6" />,
  },
  {
    step: 2,
    title: "Practice Skills",
    description: "Apply what you learn ",
    icon: <Book className="w-6 h-6" />,
  },
  {
    step: 3,
    title: "Build Projects",
    description: "Create real-world applications",
    icon: <Hammer className="w-6 h-6" />,
  },
  {
    step: 4,
    title: "Reach your frontier",
    description: "Launch your future",
    icon: <Rocket className="w-6 h-6" />,
  },
];

export const Features = () => {
  return (
    <section
      id="features"
      className="container py-24 sm:py-32 space-y-8"
    >
      <h2 className="text-3xl lg:text-4xl font-bold md:text-center font-mono text-[#d4d4d4]">
        <span className="text-[#569cd6]">const</span>{" "}
        <span className="text-[#4ec9b0]">journey</span>{" "}
        <span className="text-[#d4d4d4]">=</span>{" "}
        <span className="text-[#ce9178]">"Learner"</span>{" "}
        <span className="text-[#d4d4d4]">→</span>{" "}
        <span className="text-[#4ec9b0]">"Builder"</span>
        <span className="text-[#d4d4d4]">;</span>
      </h2>

      <p className="text-xl text-[#858585] text-center md:w-2/3 mx-auto font-mono">
        <span className="text-[#6a9955]">//</span>{" "}
        <span className="text-[#858585]">Follow this step-by-step path to transform from a learner into a skilled builder</span>
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-2 lg:gap-8 mt-12">
        {flowSteps.map(({ step, title, description, icon }, index) => (
          <div key={step} className="flex items-center w-full md:w-auto">
            <Card className="bg-[#252526] border-[#3e3e3e] flex-1 md:flex-none md:w-[200px] lg:w-[250px]">
              <CardHeader className="text-center">
                <div className="w-12 h-12 rounded-full bg-[#22c55e] text-white flex items-center justify-center mx-auto mb-2">
                  {icon}
                </div>
                <CardTitle className="text-lg lg:text-xl text-[#d4d4d4] font-mono">
                  <span className="text-[#569cd6]">const</span>{" "}
                  <span className="text-[#4ec9b0]">step{step}</span>{" "}
                  <span className="text-[#d4d4d4]">=</span>{" "}
                  <span className="text-[#ce9178]">"{title}"</span>
                  <span className="text-[#d4d4d4]">;</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center text-sm text-[#858585] font-mono">
                <span className="text-[#6a9955]">//</span>{" "}
                <span className="text-[#858585]">{description}</span>
              </CardContent>
            </Card>
            
            {index < flowSteps.length - 1 && (
              <ArrowRight className="hidden md:block w-8 h-8 text-[#22c55e] mx-2 lg:mx-4 flex-shrink-0" />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
