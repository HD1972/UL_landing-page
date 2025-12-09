import { useState, useEffect } from "react";
// import { HeroCards } from "./HeroCards";

export const Hero = () => {
  const [importText, setImportText] = useState("");
  const [showMessage, setShowMessage] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  
  const importStatement = "import {Uncover_Learning}";
  const message = "Learn to build to your frontier";

  useEffect(() => {
    // Only run once on mount
    let importIndex = 0;
    let messageIndex = 0;
    let importInterval: NodeJS.Timeout | null = null;
    let messageInterval: NodeJS.Timeout | null = null;
    
    // Type the import statement
    importInterval = setInterval(() => {
      if (importIndex < importStatement.length) {
        setImportText(importStatement.slice(0, importIndex + 1));
        importIndex++;
      } else {
        if (importInterval) {
          clearInterval(importInterval);
          importInterval = null;
        }
        // Wait a bit, then start typing the message (keep import visible)
        setTimeout(() => {
          setShowMessage(true);
          messageInterval = setInterval(() => {
            if (messageIndex < message.length) {
              setMessageText(message.slice(0, messageIndex + 1));
              messageIndex++;
            } else {
              if (messageInterval) {
                clearInterval(messageInterval);
                messageInterval = null;
              }
              setIsTyping(false); // Animation complete
            }
          }, 50); // Typing speed for message
        }, 1000); // Delay before showing message
      }
    }, 50); // Typing speed for import

    // Cleanup on unmount
    return () => {
      if (importInterval) clearInterval(importInterval);
      if (messageInterval) clearInterval(messageInterval);
    };
  }, []); // Empty dependency array - runs only once on mount

  return (
    <section>
      <div className="container py-10 md:py-16">
        <div className="text-center lg:text-start">
          <main className="text-4xl md:text-5xl font-bold font-mono text-left">
            {/* Line 1: Import and message */}
            <div className="text-[#d4d4d4] inline">
              {importText.length > 0 && (
                <>
                  <span className="text-[#569cd6]">{importText.slice(0, 6)}</span>
                  {importText.length > 6 && (
                    <>
                      <span className="text-[#d4d4d4]">{importText[6]}</span>
                      {importText.length > 7 && (
                        <>
                          <span className="text-[#d4d4d4]">{importText[7]}</span>
                          {importText.length > 8 && (
                            <>
                              <span className="text-[#4ec9b0]">
                                {importText.slice(8, importText.length - 1)}
                              </span>
                              <span className="text-[#d4d4d4]">{importText[importText.length - 1]}</span>
                            </>
                          )}
                        </>
                      )}
                    </>
                  )}
                </>
              )}
              {isTyping && importText.length < importStatement.length && (
                <span className="text-[#858585] animate-pulse ml-1">|</span>
              )}
              {showMessage && (
                <>
                  {" "}
                  <span className="text-[#ce9178]">"{messageText}"</span>
                  {isTyping && messageText.length < message.length && (
                    <span className="text-[#858585] animate-pulse ml-1">|</span>
                  )}
                </>
              )}
            </div>
            {/* Line 2: Comment */}
            <div className="text-lg md:text-xl text-[#858585] font-mono text-left mt-2">
              <span className="text-[#6a9955]">//</span>{" "}
              <span className="text-[#858585]">with uncover learning you can learn to code while you build</span>
            </div>
          </main>
        </div>

        {/* Hero cards sections */}
        {/* <div className="z-10">
          <HeroCards />
        </div> */}

        {/* Shadow effect */}
        <div className="shadow"></div>
      </div>
    </section>
  );
};
