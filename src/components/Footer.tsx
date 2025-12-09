import logoImage from "@/assets/UL_Logo.png";

export const Footer = () => {
  return (
    <footer id="footer" className="bg-[#1e1e1e] border-t border-[#3e3e3e]">
      <hr className="w-11/12 mx-auto border-[#3e3e3e]" />

      <section className="container py-20 grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-8">
        <div className="col-span-full xl:col-span-2">
          <a
            rel="noreferrer noopener"
            href="/"
            className="font-bold text-xl flex items-center font-mono text-[#d4d4d4]"
          >
            <img src={logoImage} alt="Uncover Learning Logo" className="mr-2 w-17 h-14" />
            Uncover Learning
          </a>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg font-mono text-[#d4d4d4]">Follow US</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Github
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Twitter
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Dribbble
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg font-mono text-[#d4d4d4]">Platforms</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Web
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Mobile
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Desktop
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg font-mono text-[#d4d4d4]">About</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Features
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Pricing
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              FAQ
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <h3 className="font-bold text-lg font-mono text-[#d4d4d4]">Community</h3>
          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Youtube
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Discord
            </a>
          </div>

          <div>
            <a
              rel="noreferrer noopener"
              href="#"
              className="text-[#858585] hover:text-[#d4d4d4] font-mono transition-colors"
            >
              Twitch
            </a>
          </div>
        </div>
      </section>

      <section className="container pb-14 text-center">
        <h3 className="text-[#858585] font-mono">
          &copy; 2025 {" "}
          <a
            rel="noreferrer noopener"
            target="_blank"
            href="https://www.linkedin.com/in/leopoldo-miranda/"
            className="text-[#858585] hover:text-[#22c55e] transition-colors"
          >
            Uncover Learning
          </a>
        </h3>
      </section>
    </footer>
  );
};
