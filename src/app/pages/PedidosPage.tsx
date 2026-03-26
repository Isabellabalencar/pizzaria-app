import React from "react";
import { useNavigate } from "react-router";
import { MobileLayout } from "../components/MobileLayout";
import { Logo } from "../components/Logo";
import { PageHeader } from "../components/PageHeader";
import { useOrder, Pizza } from "../context/OrderContext";

import imgMussarela from "figma:asset/fb3fd9412a45554e5ecad8ec235cb46078393641.png";
import imgCalabresa from "figma:asset/7f8edaaa81936105cb4e3b09891fd116f33ab77e.png";
import imgCarne from "figma:asset/0e22111e806342a557ba1c6d08d1504a0daa4d30.png";
import imgFrango from "figma:asset/0f936b38a9e41e5c4e037e830ddb4a3e8a638400.png";

const pizzas: Pizza[] = [
  {
    id: "mussarela",
    name: "Mussarela",
    description: "Molho de tomate, queijo mussarela, orégano e azeitonas",
    price: 15,
    image: imgMussarela,
  },
  {
    id: "calabresa",
    name: "Calabresa",
    description: "Molho de tomate, queijo mussarela, calabresa e orégano",
    price: 15,
    image: imgCalabresa,
  },
  {
    id: "carne",
    name: "Carne",
    description: "Molho de tomate, queijo mussarela, orégano e carne temperada",
    price: 15,
    image: imgCarne,
  },
  {
    id: "frango",
    name: "Frango",
    description: "Molho de tomate, queijo mussarela, frango desfiado e azeitonas",
    price: 15,
    image: imgFrango,
  },
];

export default function PedidosPage() {
  const navigate = useNavigate();
  const { setPizza } = useOrder();

  const handleSelecionarPizza = (pizza: Pizza) => {
    setPizza(pizza);
    navigate("/ingredientes");
  };

  return (
    <MobileLayout scrollable>
      <div className="flex flex-col px-8 pt-12 pb-10">
        <PageHeader backTo="/inicio" />

        <div className="mt-6 mb-8">
          <Logo size="md" />
        </div>

        <p className="text-white text-[17px] tracking-[0.07em] text-center mb-1">
          ESCOLHA O SEU SABOR
        </p>
        <p className="text-[#d2b066]/60 text-[13px] text-center mb-8">
          Toque na pizza para selecionar
        </p>

        {/* Lista de Pizzas */}
        <div className="space-y-6">
          {pizzas.map((pizza) => (
            <button
              key={pizza.id}
              onClick={() => handleSelecionarPizza(pizza)}
              className="w-full group cursor-pointer transition-transform duration-150 active:scale-[0.98]"
            >
              <div
                className="w-full rounded-[14px] overflow-hidden"
                style={{
                  border: "1px solid rgba(210,176,102,0.15)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                }}
              >
                {/* Imagem */}
                <div className="relative overflow-hidden">
                  <img
                    src={pizza.image}
                    alt={pizza.name}
                    className="w-full h-[200px] object-cover group-hover:scale-[1.03] transition-transform duration-400"
                  />
                  {/* Gradiente sobre a imagem */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                  {/* Preço badge no canto */}
                  <div
                    className="absolute bottom-4 right-4 px-3 py-1 rounded-[8px]"
                    style={{
                      background: "rgba(0,0,0,0.55)",
                      border: "1px solid rgba(210,176,102,0.45)",
                      backdropFilter: "blur(6px)",
                    }}
                  >
                    <span
                      className="text-[#d2b066] text-[20px] tracking-wide"
                      style={{ textShadow: "0 1px 6px rgba(0,0,0,0.8)" }}
                    >
                      {pizza.price}€
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div
                  className="px-5 py-4 text-left"
                  style={{ background: "#0d0d0d" }}
                >
                  <p className="text-white text-[16px] tracking-[0.04em] mb-1">
                    {pizza.name}
                  </p>
                  <p className="text-[#777] text-[13px] leading-snug">
                    {pizza.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
}