import React, { ReactNode, ButtonHTMLAttributes } from "react";

interface GoldButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "gold" | "green" | "red";
  fullWidth?: boolean;
}

const styles = {
  gold: {
    background: "linear-gradient(160deg, #d9bc7a 0%, #c9a84c 45%, #b8973d 100%)",
    boxShadow: "0 2px 12px rgba(210,176,102,0.18), inset 0 1px 0 rgba(255,255,255,0.15)",
    color: "#1a1200",
    border: "1px solid rgba(210,176,102,0.4)",
  },
  green: {
    background: "linear-gradient(160deg, #5ef07a 0%, #3ec95e 50%, #2aad4a 100%)",
    boxShadow: "0 2px 12px rgba(62,201,94,0.18), inset 0 1px 0 rgba(255,255,255,0.15)",
    color: "#0a1f0e",
    border: "1px solid rgba(62,201,94,0.3)",
  },
  red: {
    background: "linear-gradient(160deg, #e85555 0%, #cc2e2e 50%, #b01e1e 100%)",
    boxShadow: "0 2px 10px rgba(204,46,46,0.18), inset 0 1px 0 rgba(255,255,255,0.10)",
    color: "#fff",
    border: "1px solid rgba(204,46,46,0.35)",
  },
};

export function GoldButton({
  children,
  variant = "gold",
  fullWidth = true,
  className = "",
  style,
  ...props
}: GoldButtonProps) {
  return (
    <button
      className={`
        relative rounded-[10px]
        px-4 py-[14px] text-[15px] tracking-[0.08em] font-medium
        transition-all duration-150 cursor-pointer
        active:scale-[0.97] active:opacity-90
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      style={{ ...styles[variant], ...style }}
      {...props}
    >
      {children}
    </button>
  );
}
