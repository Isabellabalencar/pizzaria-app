import React from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { PageHeader } from "../components/PageHeader";
import { useOrder } from "../context/OrderContext";
import { CreditCard, Banknote, QrCode, ChevronRight } from "lucide-react";

const metodos = [
  {
    id: "cartao",
    label: "Cartão Débito / Crédito",
    sub: "Máquina de cartão na entrega",
    icon: CreditCard,
  },
  {
    id: "dinheiro",
    label: "Dinheiro",
    sub: "Troco disponível mediante aviso",
    icon: Banknote,
  },
  {
    id: "pix",
    label: "PIX",
    sub: "Chave compartilhada na entrega",
    icon: QrCode,
  },
];

export default function PagamentoPage() {
  const navigate = useNavigate();
  const { setPaymentMethod } = useOrder();

  const handleEscolher = (label: string) => {
    setPaymentMethod(label);
    navigate("/confirmacao");
  };

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-8">
        {/* Logo */}
        <div className="flex-none pt-12 pb-2">
          <PageHeader backTo="/resumo" />
          <div className="mt-5">
            <Logo size="md" />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-white text-[17px] tracking-[0.07em] text-center mb-1">
            FORMA DE PAGAMENTO
          </p>
          <p className="text-[#d2b066]/55 text-[13px] text-center mb-7">
            O pagamento é realizado somente na entrega.
          </p>

          <div className="space-y-3">
            {metodos.map((m) => (
              <button
                key={m.id}
                onClick={() => handleEscolher(m.label)}
                className="w-full flex items-center gap-4 px-5 py-4 rounded-[14px] text-left transition-all duration-150 active:scale-[0.97] group"
                style={{
                  background: "#0d0d0d",
                  border: "1px solid rgba(210,176,102,0.15)",
                  boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
                }}
              >
                {/* Ícone */}
                <div
                  className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(210,176,102,0.12)" }}
                >
                  <m.icon size={19} color="#d2b066" />
                </div>

                {/* Texto */}
                <div className="flex-1">
                  <p className="text-white text-[15px]">{m.label}</p>
                  <p className="text-[#666] text-[12px] mt-0.5">{m.sub}</p>
                </div>

                {/* Seta */}
                <ChevronRight
                  size={18}
                  color="#d2b066"
                  className="opacity-50 group-hover:opacity-100 transition-opacity"
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex-none pb-10" />
      </div>
    </MobileLayout>
  );
}