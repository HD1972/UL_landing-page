import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import logoImage from "@/assets/UL_Logo.png";

interface RouteProps {
  href: string;
  label: string;
  fileName: string;
}

const routeList: RouteProps[] = [
  {
    href: "#our mission",
    label: "our_mission.tsx",
    fileName: "ourMission.tsx",
  },
  {
    href: "#faq",
    label: "faq.tsx",
    fileName: "faq.tsx",
  },
  {
    href: "#",
    label: "Coming Soon...",
    fileName: "comingSoon.tsx",
  },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>("ourMission.tsx");
  
  return (
    <header className="sticky top-0 z-40 w-full bg-[#1e1e1e] dark:bg-[#1e1e1e] border-b border-[#3e3e3e]">
      <div className="flex items-end h-10 w-full overflow-x-auto">
        {/* Logo/Title */}
        <div className="flex items-center mr-4 mb-1 px-2 flex-shrink-0">
          <a
            rel="noreferrer noopener"
            href="/"
            className="flex items-center text-sm text-gray-400 hover:text-white font-mono"
          >
            <img src={logoImage} alt="Uncover Learning Logo" className="mr-2 w-10 h-8" />
            <span className="hidden sm:inline">Uncover Learning</span>
          </a>
        </div>
        
        {/* File Tabs - Desktop */}
        <div className="hidden md:flex items-end gap-0 overflow-x-auto">
          {routeList.map((route: RouteProps) => {
            const isActive = activeTab === route.fileName;
            const isFAQOrComingSoon = route.fileName === "faq.tsx" || route.fileName === "comingSoon.tsx";
            return (
              <a
                key={route.fileName}
                rel="noreferrer noopener"
                href={route.href}
                onClick={() => setActiveTab(route.fileName)}
                className={`
                  px-4 py-2 text-sm font-mono whitespace-nowrap
                  border-t border-l border-r rounded-t-md
                  transition-colors text-center
                  ${isFAQOrComingSoon ? 'min-w-[140px]' : ''}
                  ${isActive 
                    ? 'bg-[#2d2d2d] text-white border-[#3e3e3e] border-b-0' 
                    : 'bg-[#252526] text-gray-400 border-[#3e3e3e] hover:bg-[#2a2a2a] hover:text-gray-300'
                  }
                `}
              >
                {route.label}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu */}
        <div className="flex md:hidden items-center gap-2 ml-auto mb-1 px-2">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger className="px-2">
              <Menu className="h-5 w-5 text-gray-400" />
            </SheetTrigger>
            <SheetContent side={"left"} className="bg-[#1e1e1e] border-[#3e3e3e]">
              <SheetHeader>
                <SheetTitle className="font-mono text-white">Files</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-2 mt-4">
                {routeList.map(({ href, fileName }: RouteProps) => (
                  <a
                    rel="noreferrer noopener"
                    key={fileName}
                    href={href}
                    onClick={() => {
                      setActiveTab(fileName);
                      setIsOpen(false);
                    }}
                    className="px-3 py-2 text-sm font-mono text-gray-400 hover:text-white hover:bg-[#2a2a2a] rounded"
                  >
                    {routeList.find(r => r.fileName === fileName)?.label || fileName}
                  </a>
                ))}
                <button
                  className={`mt-4 px-3 py-2 text-sm font-mono !bg-[#22c55e] !text-white hover:!bg-[#16a34a] rounded`}
                >
                  Sign In
                </button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>

        {/* Sign In button - Desktop */}
        <div className="hidden md:flex items-center gap-2 ml-auto mb-1 px-2 flex-shrink-0">
          <button
            className={`px-3 py-1.5 text-sm font-mono !bg-[#22c55e] !text-white hover:!bg-[#16a34a] rounded`}
          >
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};
