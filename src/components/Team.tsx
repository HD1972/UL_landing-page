import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import tajHeadshot from "@/assets/TO_headshot.jpg";
import henryHeadshot from "@/assets/HD_Headshot.jpg";

interface TeamProps {
  imageUrl: string;
  name: string;
  position: string;
  socialNetworks: SociaNetworkslProps[];
}

interface SociaNetworkslProps {
  name: string;
  url: string;
}

const teamList: TeamProps[] = [
  {
    imageUrl: tajHeadshot,
    name: "Taj O'malley",
    position: "Co-Founder",
    socialNetworks: [
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/leopoldo-miranda/",
      },
    
    ],
  },
  {
    imageUrl: henryHeadshot,
    name: "Henry Dicks",
    position: "Co-Founder",
    socialNetworks: [
      {
        name: "Linkedin",
        url: "https://www.linkedin.com/in/henry-dicks/",
      },

    ],
  },

];

export const Team = () => {
  const socialIcon = (iconName: string) => {
    switch (iconName) {
      case "Linkedin":
        return <Linkedin size="20" />;

      case "Facebook":
        return <Facebook size="20" />;

      case "Instagram":
        return <Instagram size="20" />;
    }
  };

  return (
    <section
      id="team"
      className="bg-[#1e1e1e] border-b border-[#3e3e3e] container py-24 sm:py-32"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center font-mono text-[#d4d4d4]">
        <span className="text-[#569cd6]">const</span>{" "}
        <span className="text-[#4ec9b0]">team</span>{" "}
        <span className="text-[#d4d4d4]">=</span>{" "}
        <span className="text-[#ce9178]">"Our Team"</span>
        <span className="text-[#d4d4d4]">;</span>
      </h2>

      <p className="mt-4 mb-10 text-xl text-[#858585] text-center font-mono">
        <span className="text-[#6a9955]">//</span>{" "}
        <span className="text-[#858585]">Dedicated to teaching you how to build!</span>
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 gap-y-10 mx-auto max-w-4xl">
        {teamList.map(
          ({ imageUrl, name, position, socialNetworks }: TeamProps) => (
            <Card
              key={name}
              className="bg-[#252526] border-[#3e3e3e] relative mt-8 flex flex-col justify-center items-center"
            >
              <CardHeader className="mt-8 flex justify-center items-center pb-2">
                <img
                  src={imageUrl}
                  alt={`${name} ${position}`}
                  className="absolute -top-12 rounded-full w-24 h-24 aspect-square object-cover border-2 border-[#3e3e3e]"
                />
                <CardTitle className="text-center text-[#d4d4d4] font-mono">
                  <span className="text-[#569cd6]">const</span>{" "}
                  <span className="text-[#4ec9b0]">member</span>{" "}
                  <span className="text-[#d4d4d4]">=</span>{" "}
                  <span className="text-[#ce9178]">"{name}"</span>
                  <span className="text-[#d4d4d4]">;</span>
                </CardTitle>
                <CardDescription className="text-[#4ec9b0] font-mono">
                  <span className="text-[#569cd6]">const</span>{" "}
                  <span className="text-[#4ec9b0]">role</span>{" "}
                  <span className="text-[#d4d4d4]">=</span>{" "}
                  <span className="text-[#ce9178]">"{position}"</span>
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
                {socialNetworks.map(({ name, url }: SociaNetworkslProps) => (
                  <div key={name}>
                    <a
                      rel="noreferrer noopener"
                      href={url}
                      target="_blank"
                      className={`${buttonVariants({
                        variant: "ghost",
                        size: "sm",
                      })} text-[#858585] hover:text-[#d4d4d4] hover:bg-[#2d2d2d]`}
                    >
                      <span className="sr-only">{name} icon</span>
                      {socialIcon(name)}
                    </a>
                  </div>
                ))}
              </CardFooter>
            </Card>
          )
        )}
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
