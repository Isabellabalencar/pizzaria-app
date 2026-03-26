import React, { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router";

interface PageHeaderProps {
  onBack?: () => void;
  backTo?: string;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
}

export function PageHeader({ onBack, backTo, title, subtitle, children }: PageHeaderProps) {
  const navigate = useNavigate();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (backTo) {
      navigate(backTo);
    }
  };

  const showBack = !!(onBack || backTo);

  return (
    <div className="w-full flex flex-col">
      {showBack && (
        <button
          onClick={handleBack}
          className="self-start flex items-center gap-1.5 text-[#d2b066] hover:opacity-75 transition-opacity active:opacity-60 mb-5"
        >
          <ArrowLeft size={18} strokeWidth={2} />
          <span className="text-[14px] tracking-[0.04em]">Voltar</span>
        </button>
      )}
      {title && (
        <div className="w-full text-center">
          <p className="text-white text-[17px] tracking-[0.08em]">{title}</p>
          {subtitle && (
            <p className="text-[#d2b066]/60 text-[13px] mt-1 tracking-wide">{subtitle}</p>
          )}
          <div className="flex items-center justify-center gap-3 mt-3">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d2b066]/25" />
            <div className="w-1 h-1 rounded-full bg-[#d2b066]/50" />
            <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d2b066]/25" />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
