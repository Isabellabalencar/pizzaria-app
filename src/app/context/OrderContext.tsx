import React, { createContext, useContext, useState, ReactNode } from "react";

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface Ingrediente {
  id: string;
  name: string;
  price: number;
  image: string;
}

export interface OrderState {
  pizza: Pizza | null;
  ingredientes: Ingrediente[];
  paymentMethod: string | null;
}

interface OrderContextType {
  order: OrderState;
  setPizza: (pizza: Pizza) => void;
  toggleIngrediente: (ingrediente: Ingrediente) => void;
  setPaymentMethod: (method: string) => void;
  resetOrder: () => void;
  getTotal: () => number;
}

const DELIVERY_FEE = 3;

const defaultOrder: OrderState = {
  pizza: null,
  ingredientes: [],
  paymentMethod: null,
};

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [order, setOrder] = useState<OrderState>(defaultOrder);

  const setPizza = (pizza: Pizza) => {
    setOrder((prev) => ({ ...prev, pizza, ingredientes: [] }));
  };

  const toggleIngrediente = (ingrediente: Ingrediente) => {
    setOrder((prev) => {
      const exists = prev.ingredientes.find((i) => i.id === ingrediente.id);
      if (exists) {
        return { ...prev, ingredientes: prev.ingredientes.filter((i) => i.id !== ingrediente.id) };
      }
      return { ...prev, ingredientes: [...prev.ingredientes, ingrediente] };
    });
  };

  const setPaymentMethod = (method: string) => {
    setOrder((prev) => ({ ...prev, paymentMethod: method }));
  };

  const resetOrder = () => {
    setOrder(defaultOrder);
  };

  const getTotal = () => {
    const pizzaPrice = order.pizza?.price ?? 0;
    const extrasPrice = order.ingredientes.reduce((acc, i) => acc + i.price, 0);
    return pizzaPrice + extrasPrice + DELIVERY_FEE;
  };

  return (
    <OrderContext.Provider value={{ order, setPizza, toggleIngrediente, setPaymentMethod, resetOrder, getTotal }}>
      {children}
    </OrderContext.Provider>
  );
}

export function useOrder() {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error("useOrder must be used within OrderProvider");
  return ctx;
}

export { DELIVERY_FEE };
