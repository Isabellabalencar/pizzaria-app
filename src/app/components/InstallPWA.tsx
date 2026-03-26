import React, { useEffect, useState } from "react";
import { Download, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function InstallPWA() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [visible, setVisible] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    // Verificar se já está instalado como PWA
    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as any).standalone === true;

    if (isStandalone) return;

    // Verificar se o utilizador já dispensou o banner nesta sessão
    const wasDismissed = sessionStorage.getItem("pwa-banner-dismissed");
    if (wasDismissed) return;

    // Detectar iOS
    const ua = window.navigator.userAgent;
    const ios = /iphone|ipad|ipod/i.test(ua);
    setIsIOS(ios);

    if (ios) {
      // No iOS o banner nativo não funciona — mostrar instrução manual
      setTimeout(() => setVisible(true), 2500);
      return;
    }

    // Android / Chrome — aguardar evento nativo
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setTimeout(() => setVisible(true), 2500);
    };

    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") setVisible(false);
    setDeferredPrompt(null);
  };

  const handleDismiss = () => {
    setVisible(false);
    setDismissed(true);
    sessionStorage.setItem("pwa-banner-dismissed", "1");
  };

  if (!visible || dismissed) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[9999] px-4 pb-safe"
      style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom))" }}
    >
      <div
        className="w-full max-w-sm mx-auto rounded-[16px] px-5 py-4"
        style={{
          background: "linear-gradient(135deg, #100d00 0%, #1a1500 100%)",
          border: "1px solid rgba(210,176,102,0.35)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.7), 0 0 0 1px rgba(210,176,102,0.08)",
        }}
      >
        {/* Fechar */}
        <button
          onClick={handleDismiss}
          className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full"
          style={{ background: "rgba(255,255,255,0.06)" }}
        >
          <X size={14} color="#888" />
        </button>

        <div className="flex items-start gap-3 pr-5">
          {/* Ícone */}
          <div
            className="w-12 h-12 rounded-[12px] flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(210,176,102,0.12)", border: "1px solid rgba(210,176,102,0.25)" }}
          >
            <Download size={22} color="#d2b066" />
          </div>

          {/* Texto */}
          <div className="flex-1 min-w-0">
            <p className="text-white text-[14px] tracking-[0.03em] mb-0.5">
              Instalar Pizzaria Alencar
            </p>
            {isIOS ? (
              <p className="text-[#888] text-[12px] leading-snug">
                Toque em{" "}
                <span
                  className="text-[#d2b066]"
                  style={{ fontWeight: 500 }}
                >
                  Partilhar
                </span>{" "}
                e depois em{" "}
                <span className="text-[#d2b066]" style={{ fontWeight: 500 }}>
                  «Adicionar ao ecrã de início»
                </span>
              </p>
            ) : (
              <p className="text-[#888] text-[12px] leading-snug">
                Adicione ao seu telemóvel como app — sem App Store.
              </p>
            )}
          </div>
        </div>

        {/* Botão (só Android) */}
        {!isIOS && deferredPrompt && (
          <button
            onClick={handleInstall}
            className="mt-4 w-full py-2.5 rounded-[10px] text-[13px] tracking-[0.06em] transition-opacity active:opacity-80"
            style={{
              background: "linear-gradient(135deg, #d9bc7a, #c9a84c)",
              color: "#1a1200",
            }}
          >
            INSTALAR AGORA
          </button>
        )}
      </div>
    </div>
  );
}
