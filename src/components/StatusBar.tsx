export const StatusBar = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 h-6 bg-[#007acc] text-white text-xs font-mono flex items-center justify-between px-4 z-50 border-t border-[#3e3e3e]">
      <div className="flex items-center gap-4">
        <span className="text-[#d4d4d4] hover:text-white cursor-pointer">Ln 1, Col 1</span>
        <span className="text-[#858585] hover:text-white cursor-pointer">Spaces: 2</span>
        <span className="text-[#858585] hover:text-white cursor-pointer">UTF-8</span>
        <span className="text-[#858585] hover:text-white cursor-pointer">TypeScript React</span>
        <span className="text-[#858585] hover:text-white cursor-pointer">🔍</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-[#858585] hover:text-white cursor-pointer">100%</span>
        <span className="text-[#858585] hover:text-white cursor-pointer">Windows (CRLF)</span>
        <span className="text-[#858585] hover:text-white cursor-pointer">🔔</span>
      </div>
    </div>
  );
};

