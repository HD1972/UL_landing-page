import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check } from "lucide-react";

enum PopularPlanType {
  NO = 0,
  YES = 1,
}

interface PricingProps {
  title: string;
  popular: PopularPlanType;
  price: number;
  description: string;
  buttonText: string;
  benefitList: string[];
}

const pricingList: PricingProps[] = [
  {
    title: "Free",
    popular: 0,
    price: 0,
    description:
      "Lorem ipsum dolor sit, amet ipsum consectetur adipisicing elit.",
    buttonText: "Get Started",
    benefitList: [
      "Up to 2 projects",
      "2 GB Storage",
      "Upto 4 pages",
      "Community support",
      "lorem ipsum dolor",
    ],
  },
  {
    title: "Premium",
    popular: 1,
    price: 5,
    description:
      "Lorem ipsum dolor sit, amet ipsum consectetur adipisicing elit.",
    buttonText: "Start Free Trial",
    benefitList: [
      "4 Team member",
      "4 GB Storage",
      "Upto 6 pages",
      "Priority support",
      "lorem ipsum dolor",
    ],
  },
  {
    title: "Enterprise",
    popular: 0,
    price: 40,
    description:
      "Lorem ipsum dolor sit, amet ipsum consectetur adipisicing elit.",
    buttonText: "Contact US",
    benefitList: [
      "10 Team member",
      "8 GB Storage",
      "Upto 10 pages",
      "Priority support",
      "lorem ipsum dolor",
    ],
  },
];

export const Pricing = () => {
  return (
    <section
      id="pricing"
      className="bg-[#1e1e1e] border-b border-[#3e3e3e] container py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center font-mono text-[#d4d4d4]">
        <span className="text-[#569cd6]">const</span>{" "}
        <span className="text-[#4ec9b0]">pricing</span>{" "}
        <span className="text-[#d4d4d4]">=</span>{" "}
        <span className="text-[#ce9178]">"Unlimited Access"</span>
        <span className="text-[#d4d4d4]">;</span>
      </h2>
      <h3 className="text-xl text-center text-[#858585] pt-4 pb-8 font-mono">
        <span className="text-[#6a9955]">//</span>{" "}
        <span className="text-[#858585]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Alias reiciendis.</span>
      </h3>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {pricingList.map((pricing: PricingProps) => (
          <Card
            key={pricing.title}
            className={`bg-[#252526] border-[#3e3e3e] ${
              pricing.popular === PopularPlanType.YES
                ? "border-[#22c55e] border-2"
                : ""
            }`}
          >
            <CardHeader>
              <CardTitle className="flex item-center justify-between text-[#d4d4d4] font-mono">
                <span>
                  <span className="text-[#569cd6]">const</span>{" "}
                  <span className="text-[#4ec9b0]">plan</span>{" "}
                  <span className="text-[#d4d4d4]">=</span>{" "}
                  <span className="text-[#ce9178]">"{pricing.title}"</span>
                  <span className="text-[#d4d4d4]">;</span>
                </span>
                {pricing.popular === PopularPlanType.YES ? (
                  <Badge
                    variant="secondary"
                    className="text-sm bg-[#22c55e] text-white font-mono"
                  >
                    <span className="text-[#ce9178]">"Most popular"</span>
                  </Badge>
                ) : null}
              </CardTitle>
              <div className="font-mono">
                <span className="text-[#569cd6]">const</span>{" "}
                <span className="text-[#4ec9b0]">price</span>{" "}
                <span className="text-[#d4d4d4]">=</span>{" "}
                <span className="text-3xl font-bold text-[#b5cea8]">{pricing.price}</span>
                <span className="text-[#858585]">;</span>
                <span className="text-[#6a9955] ml-2">// per month</span>
              </div>

              <CardDescription className="text-[#858585] font-mono">
                <span className="text-[#6a9955]">//</span>{" "}
                <span className="text-[#858585]">{pricing.description}</span>
              </CardDescription>
            </CardHeader>

            <CardContent>
              <div className="font-mono text-sm mb-2">
                <span className="text-[#569cd6]">const</span>{" "}
                <span className="text-[#4ec9b0]">handleClick</span>{" "}
                <span className="text-[#d4d4d4]">=</span>{" "}
                <span className="text-[#569cd6]">()</span>{" "}
                <span className="text-[#d4d4d4]">=&gt;</span>{" "}
                <span className="text-[#d4d4d4]">{`{`}</span>
              </div>
              <Button className="w-full bg-[#22c55e] hover:bg-[#16a34a] text-white font-mono ml-8">
                <span className="text-[#ce9178]">"{pricing.buttonText}"</span>
              </Button>
              <div className="font-mono text-sm mt-2">
                <span className="text-[#d4d4d4]">{`};`}</span>
              </div>
            </CardContent>

            <hr className="w-4/5 m-auto mb-4 border-[#3e3e3e]" />

            <CardFooter className="flex">
              <div className="space-y-4">
                {pricing.benefitList.map((benefit: string) => (
                  <span
                    key={benefit}
                    className="flex"
                  >
                    <Check className="text-[#22c55e]" />{" "}
                    <h3 className="ml-2 text-[#d4d4d4] font-mono">
                      <span className="text-[#6a9955]">//</span>{" "}
                      <span className="text-[#858585]">{benefit}</span>
                    </h3>
                  </span>
                ))}
              </div>
            </CardFooter>
          </Card>
        ))}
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
