import React from "react";
import imgLogo from "figma:asset/01f756d0c2388987baddc25136ce65dee67e9c78.png";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function Logo({ className = "", size = "md" }: LogoProps) {
  const maxWidths = { sm: "max-w-[180px]", md: "max-w-[240px]", lg: "max-w-[280px]" };

  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Glow radial behind logo */}
      <div className="relative flex justify-center w-full">
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(210,176,102,0.10) 0%, transparent 75%)",
          }}
        />
        <img
          src={imgLogo}
          alt="Pizzaria Alencar"
          className={`relative z-10 w-full ${maxWidths[size]} object-contain`}
          style={{ imageRendering: "auto" }}
        />
        {/* Fade to black at bottom — integração com o fundo */}
        <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
      </div>

      {/* Divisor dourado */}
      <div className="flex items-center gap-3 mt-4 w-full max-w-[200px]">
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d2b066]/60" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#d2b066]/80" />
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d2b066]/60" />
      </div>
    </div>
  );
}
