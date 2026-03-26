import React from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { GoldButton } from "../components/GoldButton";
import { PageHeader } from "../components/PageHeader";
import { useOrder, Ingrediente } from "../context/OrderContext";
import { Check } from "lucide-react";

import imgQueijo from "figma:asset/c444eb0b5bf479005cefe462a1063964545f2c03.png";
import imgMolho from "figma:asset/e85a012ffdac5cf11019c316d02003a5bcb57ebb.png";
import imgCheddar from "figma:asset/1daaedc3e3f2c27d94d2c1d629b2a01c239ba486.png";
import imgBacon from "figma:asset/b1bdb3fd1da81396fd4f022c9c882dd665eb826f.png";
import imgCalabresaExtra from "figma:asset/0181e4db59357119e45d989e6ff573043e9f2281.png";

const ingredientes: Ingrediente[] = [
  { id: "queijo", name: "+Queijo", price: 2, image: imgQueijo },
  { id: "molho", name: "+Molho", price: 1, image: imgMolho },
  { id: "cheddar", name: "Cheddar", price: 3, image: imgCheddar },
  { id: "bacon", name: "+Bacon", price: 3, image: imgBacon },
  { id: "calabresa-extra", name: "+Calabresa", price: 2, image: imgCalabresaExtra },
];

export default function IngredientesSelecionarPage() {
  const navigate = useNavigate();
  const { order, toggleIngrediente } = useOrder();

  const isSelected = (id: string) => order.ingredientes.some((i) => i.id === id);
  const totalExtras = order.ingredientes.reduce((s, i) => s + i.price, 0);

  return (
    <MobileLayout scrollable>
      <div className="flex flex-col px-8 pt-12 pb-10">
        <PageHeader backTo="/ingredientes" />

        <div className="mt-6 mb-8">
          <Logo size="md" />
        </div>

        <p className="text-white text-[17px] tracking-[0.07em] text-center mb-1">
          INGREDIENTES EXTRAS
        </p>
        <p className="text-[#d2b066]/60 text-[13px] text-center mb-8">
          Selecione um ou mais itens
        </p>

        {/* Lista de Ingredientes */}
        <div className="space-y-4 mb-6">
          {ingredientes.map((ing) => {
            const selected = isSelected(ing.id);
            return (
              <button
                key={ing.id}
                onClick={() => toggleIngrediente(ing)}
                className="w-full cursor-pointer transition-all duration-150 active:scale-[0.98]"
              >
                <div
                  className="w-full rounded-[14px] overflow-hidden"
                  style={{
                    border: selected
                      ? "1.5px solid rgba(210,176,102,0.7)"
                      : "1px solid rgba(210,176,102,0.12)",
                    boxShadow: selected
                      ? "0 0 16px rgba(210,176,102,0.12)"
                      : "0 2px 10px rgba(0,0,0,0.4)",
                    transition: "border 0.15s, box-shadow 0.15s",
                  }}
                >
                  {/* Imagem */}
                  <div className="relative overflow-hidden">
                    <img
                      src={ing.image}
                      alt={ing.name}
                      className="w-full h-[120px] object-cover"
                      style={{
                        filter: selected ? "none" : "brightness(0.82)",
                        transition: "filter 0.15s",
                      }}
                    />
                    {/* Preço badge sobre a imagem */}
                    <div
                      className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-[7px]"
                      style={{
                        background: "rgba(0,0,0,0.55)",
                        border: "1px solid rgba(210,176,102,0.4)",
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      <span className="text-[#d2b066] text-[17px] tracking-wide">
                        +{ing.price}€
                      </span>
                    </div>
                  </div>

                  {/* Info */}
                  <div
                    className="px-5 py-3 flex items-center justify-between"
                    style={{ background: "#0d0d0d" }}
                  >
                    <p className="text-white text-[15px] tracking-[0.03em]">
                      {ing.name}
                    </p>
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-150"
                      style={{
                        background: selected ? "#d2b066" : "transparent",
                        border: selected ? "none" : "1.5px solid #333",
                      }}
                    >
                      {selected && <Check size={13} color="#1a1200" strokeWidth={3} />}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Rodapé de seleção */}
        {order.ingredientes.length > 0 && (
          <div
            className="w-full rounded-[12px] px-5 py-3.5 mb-5"
            style={{
              background: "#0d0d0d",
              border: "1px solid rgba(210,176,102,0.2)",
            }}
          >
            <div className="flex justify-between items-center">
              <p className="text-[#d2b066]/70 text-[13px]">
                {order.ingredientes.length} item(ns) selecionado(s)
              </p>
              <p className="text-[#d2b066] text-[17px]">+{totalExtras}€</p>
            </div>
          </div>
        )}

        {/* Botões */}
        <div className="space-y-3">
          <GoldButton
            variant="green"
            onClick={() => navigate("/resumo")}
            disabled={order.ingredientes.length === 0}
            style={
              order.ingredientes.length === 0
                ? { opacity: 0.45, cursor: "not-allowed" }
                : {}
            }
          >
            CONFIRMAR INGREDIENTES
          </GoldButton>
          <GoldButton variant="gold" onClick={() => navigate("/ingredientes")}>
            VOLTAR
          </GoldButton>
        </div>
      </div>
    </MobileLayout>
  );
}