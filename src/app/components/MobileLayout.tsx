import React, { ReactNode } from "react";

interface MobileLayoutProps {
  children: ReactNode;
  scrollable?: boolean;
}

export function MobileLayout({ children, scrollable = false }: MobileLayoutProps) {
  return (
    <div
      className="min-h-screen flex items-start justify-center"
      style={{ background: "#000" }}
    >
      <div
        className={`w-full max-w-[430px] min-h-screen relative ${
          scrollable ? "overflow-y-auto" : "overflow-hidden"
        }`}
        style={{
          background: "#000",
          minHeight: "100svh",
        }}
      >
        {children}
      </div>
    </div>
  );
}
