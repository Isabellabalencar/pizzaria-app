import React from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { useOrder } from "../context/OrderContext";

const WHATSAPP_NUMBER = "351912345678";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Olá! Gostaria de falar com um atendente da Pizzaria Alencar."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export default function HomePage() {
  const navigate = useNavigate();
  const { resetOrder } = useOrder();

  const handleFazerPedido = () => {
    resetOrder();
    navigate("/pedidos");
  };

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-8">
        {/* Logo — terço superior */}
        <div className="flex-none pt-14 pb-4">
          <Logo size="lg" />
        </div>

        {/* Saudação */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <p className="text-white text-[17px] tracking-[0.1em] text-center mb-1">
            SEJA BEM-VINDO(A)
          </p>
          <p className="text-[#d2b066]/60 text-[13px] text-center tracking-wide">
            O que deseja fazer hoje?
          </p>
        </div>

        {/* Botões */}
        <div className="flex-none pb-12 space-y-3">
          <GoldButton variant="gold" onClick={handleFazerPedido}>
            FAZER PEDIDO
          </GoldButton>
          <GoldButton variant="gold" onClick={() => window.open(WHATSAPP_URL, "_blank")}>
            FALAR COM ATENDENTE
          </GoldButton>
          <GoldButton variant="red" onClick={() => navigate("/")}>
            SAIR DA CONTA
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}