import React, { useState, useRef, useEffect } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

interface CodeEditorProps {
  children: React.ReactNode;
  startLine?: number;
  fileName?: string;
  defaultCollapsed?: boolean;
  estimatedLines?: number;
}

export const CodeEditor = ({ 
  children, 
  startLine = 1, 
  fileName,
  defaultCollapsed = false,
  estimatedLines = 40
}: CodeEditorProps) => {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const contentRef = useRef<HTMLDivElement>(null);
  const [lineCount, setLineCount] = useState(estimatedLines);
  
  useEffect(() => {
    if (contentRef.current && !isCollapsed) {
      // Calculate approximate line count based on content height
      const height = contentRef.current.offsetHeight;
      const lineHeight = 24; // Approximate line height in pixels
      const calculatedLines = Math.max(estimatedLines, Math.ceil(height / lineHeight) + 10);
      setLineCount(calculatedLines);
    }
  }, [isCollapsed, estimatedLines]);
  
  return (
    <div className="relative bg-[#1e1e1e] border-b border-[#3e3e3e] w-full max-w-full overflow-x-hidden">
      {/* Breadcrumbs */}
      {fileName && (
        <div className="bg-[#252526] border-b border-[#3e3e3e] px-4 py-1 text-xs text-[#858585] font-mono flex items-center">
          <span className="text-[#569cd6]">src</span>
          <span className="mx-1 text-[#3e3e3e]">/</span>
          <span className="text-[#569cd6]">components</span>
          <span className="mx-1 text-[#3e3e3e]">/</span>
          <span className="text-[#d4d4d4]">{fileName}</span>
        </div>
      )}
      
      {/* File name bar */}
      {fileName && (
        <div className="bg-[#252526] border-b border-[#3e3e3e] px-4 py-1.5 text-sm text-[#858585] font-mono flex items-center justify-between">
          <div className="flex items-center">
            <span className="text-[#569cd6]">📄</span>
            <span className="ml-2 text-[#d4d4d4]">{fileName}</span>
            <span className="ml-2 text-[#858585] text-xs">●</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#858585]">TypeScript React</span>
          </div>
        </div>
      )}
      
      {/* Code editor view */}
      <div className="flex w-full max-w-full">
        {/* Line numbers gutter */}
        <div className="bg-[#1e1e1e] border-r border-[#3e3e3e] px-2 sm:px-3 py-4 text-right select-none flex-shrink-0" style={{ minWidth: '50px', width: '50px' }}>
          <div className="font-mono text-xs sm:text-sm text-[#858585] leading-6">
            {Array.from({ length: lineCount }, (_, i) => {
              const lineNum = startLine + i;
              return (
                <div key={lineNum} className="h-6 flex items-center justify-end">
                  {lineNum}
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Code folding indicators and content */}
        <div className="flex-1 relative min-w-0 max-w-full overflow-x-hidden">
          {/* Minimap indicator (visual representation) */}
          <div className="absolute right-0 top-0 bottom-0 w-3 bg-[#1e1e1e] border-l border-[#3e3e3e] opacity-60">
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
          {/* Folding indicators */}
          <div className="absolute left-0 top-0 w-4 z-10">
            {Array.from({ length: lineCount }, (_, i) => {
              const lineNum = startLine + i;
              // Show folding indicator on certain lines (like function definitions, sections)
              const showFolding = i === 0 || i === 3 || i === 6 || i === 10;
              
              return (
                <div 
                  key={lineNum} 
                  className="h-6 flex items-center justify-center"
                >
                  {showFolding && (
                    <button 
                      className="text-[#858585] hover:text-[#d4d4d4] cursor-pointer transition-colors"
                      onClick={() => setIsCollapsed(!isCollapsed)}
                    >
                      {isCollapsed ? (
                        <ChevronRight className="w-3 h-3" />
                      ) : (
                        <ChevronDown className="w-3 h-3" />
                      )}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
          
          {/* Content area with code-like indentation */}
          <div 
            ref={contentRef}
            className={`pl-6 pr-8 sm:pr-10 py-4 w-full max-w-full font-mono ${isCollapsed ? 'hidden' : ''}`}
            style={{ tabSize: 2 }}
          >
            <div className="text-[#d4d4d4]">
              {children}
            </div>
          </div>
          
          {/* Collapsed view */}
          {isCollapsed && (
            <div className="pl-6 pr-2 sm:pr-4 py-4 text-[#858585] font-mono text-sm">
              <span className="text-[#858585]">// ...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

