import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { MedalIcon, MapIcon, PlaneIcon, GiftIcon } from "../components/Icons";

interface FeatureProps {
  icon: JSX.Element;
  title: string;
  description: string;
}

const features: FeatureProps[] = [
  {
    icon: <MedalIcon />,
    title: "Accessibility",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
  },
  {
    icon: <MapIcon />,
    title: "Community",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
  },
  {
    icon: <PlaneIcon />,
    title: "Scalability",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
  },
  {
    icon: <GiftIcon />,
    title: "Gamification",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Illum quas provident cum",
  },
];

export const HowItWorks = () => {
  return (
    <section
      id="howItWorks"
      className="container text-center py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold font-mono text-[#d4d4d4]">
        <span className="text-[#569cd6]">function</span>{" "}
        <span className="text-[#4ec9b0]">howItWorks</span>
        <span className="text-[#d4d4d4]">()</span>{" "}
        <span className="text-[#d4d4d4]">{`{`}</span>
      </h2>
      <p className="md:w-3/4 mx-auto mt-4 mb-8 text-xl text-[#858585] font-mono">
        <span className="text-[#6a9955]">//</span>{" "}
        <span className="text-[#858585]">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis dolor pariatur sit!</span>
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map(({ icon, title, description }: FeatureProps) => (
          <Card
            key={title}
            className="bg-[#252526] border-[#3e3e3e]"
          >
            <CardHeader>
              <CardTitle className="grid gap-4 place-items-center text-[#d4d4d4] font-mono">
                {icon}
                <div>
                  <span className="text-[#569cd6]">const</span>{" "}
                  <span className="text-[#4ec9b0]">{title.toLowerCase().replace(/\s+/g, '')}</span>{" "}
                  <span className="text-[#d4d4d4]">=</span>{" "}
                  <span className="text-[#ce9178]">"{title}"</span>
                  <span className="text-[#d4d4d4]">;</span>
                </div>
              </CardTitle>
            </CardHeader>
            <CardContent className="text-[#858585] font-mono">
              <span className="text-[#6a9955]">//</span>{" "}
              <span className="text-[#858585]">{description}</span>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
