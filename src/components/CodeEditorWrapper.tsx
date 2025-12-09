import React, { useRef, useEffect, useState } from "react";

interface CodeEditorWrapperProps {
  children: React.ReactNode;
}

export const CodeEditorWrapper = ({ children }: CodeEditorWrapperProps) => {
  const contentRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(10);
  
  useEffect(() => {
    const calculateLineCount = () => {
      if (contentRef.current) {
        // Calculate approximate line count based on content height
        const height = contentRef.current.offsetHeight;
        const lineHeight = 24; // Approximate line height in pixels
        const calculatedLines = Math.max(90, Math.ceil(height / lineHeight) + 0);
        setLineCount(calculatedLines);
      }
    };
    
    // Calculate initially
    calculateLineCount();
    
    // Recalculate on resize
    window.addEventListener('resize', calculateLineCount);
    
    // Use MutationObserver to watch for content changes
    const observer = new MutationObserver(calculateLineCount);
    if (contentRef.current) {
      observer.observe(contentRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['style', 'class']
      });
    }
    
    return () => {
      window.removeEventListener('resize', calculateLineCount);
      observer.disconnect();
    };
  }, [children]);
  
  return (
    <div className="relative bg-[#1e1e1e] w-full max-w-full overflow-x-hidden">
      {/* Single file header */}
      <div className="bg-[#252526] border-b border-[#3e3e3e]">
        {/* Breadcrumbs */}
        <div className="px-4 py-1 text-xs text-[#858585] font-mono flex items-center">
          <span className="text-[#569cd6]">src</span>
          <span className="mx-1 text-[#3e3e3e]">/</span>
          <span className="text-[#569cd6]">components</span>
          <span className="mx-1 text-[#3e3e3e]">/</span>
          <span className="text-[#d4d4d4]">LandingPage.tsx</span>
        </div>
        
        {/* File name bar */}
        <div className="px-4 py-1.5 text-sm text-[#858585] font-mono flex items-center justify-between border-t border-[#3e3e3e]">
          <div className="flex items-center">
            <span className="text-[#569cd6]">📄</span>
            <span className="ml-2 text-[#d4d4d4]">LandingPage.tsx</span>
            <span className="ml-2 text-[#858585] text-xs">●</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#858585]">TypeScript React</span>
          </div>
        </div>
      </div>
      
      {/* Code editor view */}
      <div className="flex w-full max-w-full relative">
        {/* Line numbers gutter - continuous and sticky */}
        <div className="bg-[#1e1e1e] border-r border-[#3e3e3e] px-2 sm:px-3 py-4 text-right select-none flex-shrink-0 overflow-hidden" style={{ minWidth: '50px', width: '50px', position: 'sticky', top: 0, alignSelf: 'flex-start' }}>
          <div className="font-mono text-xs sm:text-sm text-[#858585] leading-6">
            {Array.from({ length: lineCount }, (_, i) => {
              const lineNum = i + 1;
              return (
                <div key={lineNum} className="h-6 flex items-center justify-end">
                  {lineNum}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Content area */}
        <div className="flex-1 relative min-w-0 max-w-full overflow-x-hidden">
          {/* Minimap indicator */}
          <div className="absolute right-0 top-0 bottom-0 w-3 bg-[#1e1e1e] border-l border-[#3e3e3e] opacity-60 z-10">
            <div className="h-full w-full relative">
              {Array.from({ length: Math.floor(lineCount / 10) }, (_, i) => (
                <div 
                  key={i} 
                  className="absolute w-full bg-[#3e3e3e] opacity-40"
                  style={{ 
                    top: `${(i * 10 / lineCount) * 100}%`, 
                    height: `${(10 / lineCount) * 100}%` 
                  }}
                ></div>
              ))}
            </div>
          </div>
          
          {/* Content area */}
          <div 
            ref={contentRef}
            className="pl-6 pr-8 sm:pr-10 py-4 w-full max-w-full font-mono"
            style={{ tabSize: 2 }}
          >
            <div className="text-[#d4d4d4]">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

