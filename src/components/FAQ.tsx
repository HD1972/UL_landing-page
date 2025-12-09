import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Linkedin } from "lucide-react";
import tajHeadshot from "@/assets/TO_headshot.jpg";
import henryHeadshot from "@/assets/HD_Headshot.jpg";

interface FAQProps {
  question: string;
  answer: string;
  value: string;
}

const FAQList: FAQProps[] = [
  {
    question: "Is it free to get started?",
    answer: "Yes. for now its free to get started.",
    value: "item-1",
  },
  {
    question: "Lorem ipsum dolor sit amet consectetur adipisicing elit?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint labore quidem quam? Consectetur sapiente iste rerum reiciendis animi nihil nostrum sit quo, modi quod.",
    value: "item-2",
  },
  {
    question:
      "Lorem ipsum dolor sit amet  Consectetur natus dolores minus quibusdam?",
    answer:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore qui nostrum reiciendis veritatis necessitatibus maxime quis ipsa vitae cumque quo?",
    value: "item-3",
  },
  {
    question: "Lorem ipsum dolor sit amet, consectetur adipisicing elit?",
    answer: "Lorem ipsum dolor sit amet consectetur, adipisicing elit.",
    value: "item-4",
  },
  {
    question:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Consectetur natus?",
    answer:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sint labore quidem quam? Consectetur sapiente iste rerum reiciendis animi nihil nostrum sit quo, modi quod.",
    value: "item-5",
  },
];

export const FAQ = () => {
  return (
    <section
      id="faq"
      className="container py-24 sm:py-32"
    >
      <div className="font-mono text-left mb-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#d4d4d4] mb-4">
          <span className="text-[#569cd6]">const</span>{" "}
          <span className="text-[#4ec9b0]">faq</span>{" "}
          <span className="text-[#d4d4d4]">=</span>{" "}
          <span className="text-[#ce9178]">"Frequently Asked Questions"</span>
          <span className="text-[#d4d4d4]">;</span>
        </h2>
      </div>

      <div>
        <Accordion
          type="single"
          collapsible
          className="w-full AccordionRoot"
        >
        {FAQList.map(({ question, answer, value }: FAQProps) => (
          <AccordionItem
            key={value}
            value={value}
          >
            <AccordionTrigger className="text-left font-mono text-[#858585] hover:text-[#858585]">
              {question}
            </AccordionTrigger>

            <AccordionContent className="font-mono text-[#858585]">
              <span className="text-[#6a9955]">//</span>{" "}
              <span className="text-[#858585]">{answer}</span>
            </AccordionContent>
          </AccordionItem>
        ))}
        
        {/* Our Team Section */}
        <AccordionItem value="team">
          <AccordionTrigger className="text-left font-mono text-[#858585] hover:text-[#858585]">
            Our Team
          </AccordionTrigger>
          <AccordionContent>
            <div className="max-w-4xl mx-auto font-mono text-left space-y-8 pt-4">
              <div className="text-xl text-[#858585] mb-6">
                <span className="text-[#6a9955]">//</span>{" "}
                <span className="text-[#858585]">Dedicated to teaching you how to build!</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10">
                {/* Taj O'malley */}
                <Card className="bg-[#252526] border-[#3e3e3e] relative mt-8 flex flex-col justify-center items-center">
                  <CardHeader className="mt-8 flex justify-center items-center pb-2">
                    <img
                      src={tajHeadshot}
                      alt="Taj O'malley Co-Founder"
                      className="absolute -top-12 rounded-full w-24 h-24 aspect-square object-cover border-2 border-[#3e3e3e]"
                    />
                    <CardTitle className="text-center text-[#d4d4d4] font-mono">
                      <span className="text-[#569cd6]">const</span>{" "}
                      <span className="text-[#4ec9b0]">member</span>{" "}
                      <span className="text-[#d4d4d4]">=</span>{" "}
                      <span className="text-[#ce9178]">"Taj O'malley"</span>
                      <span className="text-[#d4d4d4]">;</span>
                    </CardTitle>
                    <CardDescription className="text-[#4ec9b0] font-mono">
                      <span className="text-[#569cd6]">const</span>{" "}
                      <span className="text-[#4ec9b0]">role</span>{" "}
                      <span className="text-[#d4d4d4]">=</span>{" "}
                      <span className="text-[#ce9178]">"Co-Founder"</span>
                      <span className="text-[#d4d4d4]">;</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pb-2 text-[#858585] font-mono">
                    <p>
                      <span className="text-[#6a9955]">//</span>{" "}
                      <span className="text-[#858585]">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</span>
                    </p>
                  </CardContent>
                  <CardFooter>
                    <a
                      rel="noreferrer noopener"
                      href="https://www.linkedin.com/in/leopoldo-miranda/"
                      target="_blank"
                      className={`${buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })} text-[#858585] hover:text-[#d4d4d4] hover:bg-[#2d2d2d]`}
                    >
                      <span className="sr-only">Linkedin icon</span>
                      <Linkedin size="20" />
                    </a>
                  </CardFooter>
                </Card>
                
                {/* Henry Dicks */}
                <Card className="bg-[#252526] border-[#3e3e3e] relative mt-8 flex flex-col justify-center items-center">
                  <CardHeader className="mt-8 flex justify-center items-center pb-2">
                    <img
                      src={henryHeadshot}
                      alt="Henry Dicks Co-Founder"
                      className="absolute -top-12 rounded-full w-24 h-24 aspect-square object-cover border-2 border-[#3e3e3e]"
                    />
                    <CardTitle className="text-center text-[#d4d4d4] font-mono">
                      <span className="text-[#569cd6]">const</span>{" "}
                      <span className="text-[#4ec9b0]">member</span>{" "}
                      <span className="text-[#d4d4d4]">=</span>{" "}
                      <span className="text-[#ce9178]">"Henry Dicks"</span>
                      <span className="text-[#d4d4d4]">;</span>
                    </CardTitle>
                    <CardDescription className="text-[#4ec9b0] font-mono">
                      <span className="text-[#569cd6]">const</span>{" "}
                      <span className="text-[#4ec9b0]">role</span>{" "}
                      <span className="text-[#d4d4d4]">=</span>{" "}
                      <span className="text-[#ce9178]">"Co-Founder"</span>
                      <span className="text-[#d4d4d4]">;</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="text-center pb-2 text-[#858585] font-mono">
                    <p>
                      <span className="text-[#6a9955]">//</span>{" "}
                      <span className="text-[#858585]">Lorem ipsum dolor sit amet, consectetur adipisicing elit.</span>
                    </p>
                  </CardContent>
                  <CardFooter>
                    <a
                      rel="noreferrer noopener"
                      href="https://www.linkedin.com/in/henry-dicks/"
                      target="_blank"
                      className={`${buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })} text-[#858585] hover:text-[#d4d4d4] hover:bg-[#2d2d2d]`}
                    >
                      <span className="sr-only">Linkedin icon</span>
                      <Linkedin size="20" />
                    </a>
                  </CardFooter>
                </Card>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      </div>

      <div className="font-mono text-left mt-8">
        <div className="text-[#d4d4d4]">
          <span className="text-[#6a9955]">//</span>{" "}
          <span className="text-[#858585]">Still have questions? </span>
          <a
            rel="noreferrer noopener"
            href="#"
            className="text-[#4ec9b0] transition-all border-[#4ec9b0] hover:border-b-2"
          >
            Contact us
          </a>
        </div>
      </div>
    </section>
  );
};
