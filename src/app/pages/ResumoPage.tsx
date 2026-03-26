import React from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { PageHeader } from "../components/PageHeader";
import { useOrder, DELIVERY_FEE } from "../context/OrderContext";

function LineItem({
  label,
  value,
  dim = false,
}: {
  label: string;
  value: string;
  dim?: boolean;
}) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className={`text-[15px] ${dim ? "text-[#888]" : "text-white"}`}>{label}</span>
      <span
        className="flex-1 mx-3 border-b border-dotted border-white/10"
        style={{ minWidth: 20 }}
      />
      <span className={`text-[15px] ${dim ? "text-[#888]" : "text-[#d2b066]"}`}>{value}</span>
    </div>
  );
}

export default function ResumoPage() {
  const navigate = useNavigate();
  const { order, getTotal } = useOrder();

  const handleVoltar = () => {
    navigate(order.ingredientes.length > 0 ? "/ingredientes-selecionar" : "/ingredientes");
  };

  if (!order.pizza) {
    navigate("/pedidos");
    return null;
  }

  return (
    <MobileLayout>
      <div className="flex flex-col min-h-screen px-8">
        {/* Logo */}
        <div className="flex-none pt-12 pb-2">
          <PageHeader onBack={handleVoltar} />
          <div className="mt-5">
            <Logo size="md" />
          </div>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 flex flex-col justify-center">
          <p className="text-white text-[17px] tracking-[0.07em] text-center mb-7">
            RESUMO DO PEDIDO
          </p>

          <div
            className="w-full rounded-[14px] px-6 py-2"
            style={{
              background: "#0a0a0a",
              border: "1px solid rgba(210,176,102,0.15)",
            }}
          >
            <LineItem label={order.pizza.name} value={`${order.pizza.price}€`} />

            {order.ingredientes.map((ing) => (
              <LineItem key={ing.id} label={ing.name} value={`${ing.price}€`} />
            ))}

            <LineItem label="Taxa de Entrega" value={`${DELIVERY_FEE}€`} dim />
          </div>

          {/* Divisor */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-[#d2b066]/20" />
            <div className="w-1 h-1 rounded-full bg-[#d2b066]/40" />
            <div className="flex-1 h-px bg-[#d2b066]/20" />
          </div>

          {/* Total — destaque principal */}
          <div
            className="w-full rounded-[14px] px-6 py-5 flex items-center justify-between"
            style={{
              background: "linear-gradient(135deg, #0f0c00 0%, #1a1400 100%)",
              border: "1px solid rgba(210,176,102,0.3)",
              boxShadow: "0 4px 24px rgba(210,176,102,0.06)",
            }}
          >
            <span className="text-[#d2b066]/70 text-[14px] tracking-[0.07em]">
              VALOR TOTAL
            </span>
            <span
              className="text-[34px] tracking-[0.02em]"
              style={{
                background: "linear-gradient(135deg, #e8d08a 0%, #d2b066 50%, #b8933a 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: "drop-shadow(0 1px 8px rgba(210,176,102,0.3))",
              }}
            >
              {getTotal()}€
            </span>
          </div>
        </div>

        {/* Botão */}
        <div className="flex-none pb-12 space-y-3 pt-6">
          <GoldButton variant="gold" onClick={() => navigate("/pagamento")}>
            ESCOLHER FORMA DE PAGAMENTO
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}