import React from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { useOrder } from "../context/OrderContext";

export default function IngredientesPage() {
  const navigate = useNavigate();
  const { order } = useOrder();

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-8">
        {/* Logo */}
        <div className="flex-none pt-14 pb-4">
          <Logo size="lg" />
        </div>

        {/* Conteúdo central */}
        <div className="flex-1 flex flex-col items-center justify-center gap-2">
          {order.pizza && (
            <div
              className="w-full rounded-[12px] px-4 py-3 mb-4 text-center"
              style={{
                background: "#0d0d0d",
                border: "1px solid rgba(210,176,102,0.15)",
              }}
            >
              <p className="text-[#d2b066]/70 text-[12px] tracking-[0.06em] mb-0.5">
                PIZZA SELECIONADA
              </p>
              <p className="text-white text-[15px]">{order.pizza.name}</p>
            </div>
          )}

          <p className="text-white text-[17px] tracking-[0.05em] text-center px-4">
            Deseja adicionar algum ingrediente extra?
          </p>
          <p className="text-[#d2b066]/50 text-[13px] text-center">
            Ingredientes adicionais têm custo extra.
          </p>
        </div>

        {/* Botões */}
        <div className="flex-none pb-12 space-y-3">
          <GoldButton variant="green" onClick={() => navigate("/ingredientes-selecionar")}>
            SIM, QUERO ADICIONAR
          </GoldButton>
          <GoldButton variant="gold" onClick={() => navigate("/resumo")}>
            NÃO, CONTINUAR
          </GoldButton>
          <GoldButton variant="red" onClick={() => navigate("/pedidos")}>
            VOLTAR
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}