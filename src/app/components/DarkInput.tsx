import React, { InputHTMLAttributes, forwardRef, ReactNode } from "react";

interface DarkInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  rightElement?: ReactNode;
  error?: string;
}

export const DarkInput = forwardRef<HTMLInputElement, DarkInputProps>(
  ({ label, rightElement, error, className = "", ...props }, ref) => {
    return (
      <div className="space-y-1.5">
        {label && (
          <label className="block text-[#d2b066] text-[13px] tracking-[0.06em] uppercase">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            ref={ref}
            className={`
              w-full rounded-[10px] px-4 py-3.5
              text-[16px] text-white placeholder-[#555]
              outline-none transition-all duration-200
              ${className}
            `}
            style={{
              background: "#111111",
              border: error ? "1px solid #cc2e2e" : "1px solid #2a2a2a",
              boxShadow: "inset 0 1px 3px rgba(0,0,0,0.4)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.border = "1px solid #d2b066";
              e.currentTarget.style.boxShadow =
                "inset 0 1px 3px rgba(0,0,0,0.4), 0 0 0 3px rgba(210,176,102,0.08)";
              props.onFocus?.(e);
            }}
            onBlur={(e) => {
              e.currentTarget.style.border = error ? "1px solid #cc2e2e" : "1px solid #2a2a2a";
              e.currentTarget.style.boxShadow = "inset 0 1px 3px rgba(0,0,0,0.4)";
              props.onBlur?.(e);
            }}
            {...props}
          />
          {rightElement && (
            <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#555]">
              {rightElement}
            </div>
          )}
        </div>
        {error && <p className="text-[#e05555] text-[13px] mt-1">{error}</p>}
      </div>
    );
  }
);

DarkInput.displayName = "DarkInput";
