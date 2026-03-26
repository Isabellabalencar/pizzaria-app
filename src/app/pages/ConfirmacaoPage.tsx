import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { useOrder } from "../context/OrderContext";
import svgPaths from "../../imports/svg-1ktk2gb582";

const WHATSAPP_NUMBER = "351912345678";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá! Gostaria de falar com um atendente da Pizzaria Alencar sobre o meu pedido."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function ConfirmacaoPage() {
  const navigate = useNavigate();
  const { order, getTotal, resetOrder } = useOrder();
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 200);
    return () => clearTimeout(t);
  }, []);

  const handleNovoPedido = () => {
    resetOrder();
    navigate("/inicio");
  };

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-8">
        {/* Logo */}
        <div className="flex-none pt-14 pb-4">
          <Logo size="md" />
        </div>

        {/* Conteúdo */}
        <div className="flex-1 flex flex-col items-center justify-center">
          {/* Check animado */}
          <div className="w-[120px] h-[120px] mb-7">
            <svg
              viewBox="0 0 163 167"
              fill="none"
              className="w-full h-full"
              style={{
                filter: "drop-shadow(0 0 18px rgba(210,176,102,0.25))",
              }}
            >
              <path
                d={svgPaths.p4dea380}
                stroke="#d2b066"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="5"
                strokeDasharray="600"
                strokeDashoffset={drawn ? 0 : 600}
                style={{ transition: "stroke-dashoffset 0.9s ease" }}
              />
            </svg>
          </div>

          <p className="text-white text-[18px] tracking-[0.07em] text-center mb-1">
            PEDIDO CONFIRMADO!
          </p>
          <p className="text-[#d2b066]/60 text-[13px] text-center mb-7">
            Estamos preparando o seu pedido.
          </p>

          {/* Card de resumo */}
          {order.pizza && (
            <div
              className="w-full rounded-[14px] px-6 py-5 mb-4"
              style={{
                background: "#0a0a0a",
                border: "1px solid rgba(210,176,102,0.15)",
              }}
            >
              <p className="text-[#d2b066]/60 text-[12px] tracking-[0.06em] mb-4 text-center">
                DETALHES DO PEDIDO
              </p>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-white text-[15px]">{order.pizza.name}</span>
                  <span className="text-[#d2b066] text-[15px]">{order.pizza.price}€</span>
                </div>
                {order.ingredientes.map((ing) => (
                  <div key={ing.id} className="flex justify-between">
                    <span className="text-[#888] text-[14px]">{ing.name}</span>
                    <span className="text-[#888] text-[14px]">+{ing.price}€</span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-[#d2b066]/12 my-4" />

              {/* Total destacado no card de confirmação */}
              <div className="flex justify-between items-center">
                <span className="text-[#d2b066]/60 text-[13px] tracking-[0.05em]">
                  TOTAL NA ENTREGA
                </span>
                <span
                  className="text-[26px] tracking-[0.02em]"
                  style={{
                    background: "linear-gradient(135deg, #e8d08a 0%, #d2b066 50%, #b8933a 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  {getTotal()}€
                </span>
              </div>

              {order.paymentMethod && (
                <div className="flex justify-between items-center mt-2">
                  <span className="text-[#555] text-[13px]">Pagamento</span>
                  <span className="text-white text-[13px]">{order.paymentMethod}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Botões */}
        <div className="flex-none pb-12 space-y-3">
          <GoldButton variant="gold" onClick={() => window.open(WHATSAPP_URL, "_blank")}>
            FALAR COM ATENDENTE
          </GoldButton>
          <GoldButton variant="green" onClick={handleNovoPedido}>
            FAZER NOVO PEDIDO
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}