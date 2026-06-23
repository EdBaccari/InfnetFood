import { createContext, useContext, useState } from "react";

const StoreContext = createContext();

export function StoreProvider({ children }) {
  const [carrinho, setCarrinho] = useState([]);

  function addToCarrinho(produto, quantidade) {
    setCarrinho((prev) => {
      const index = prev.findIndex((p) => p.id === produto.id);

      if (index >= 0) {
        const novo = [...prev];
        novo[index].quantidade += quantidade;
        return novo;
      }

      return [...prev, { ...produto, quantidade }];
    });
  }

  function removerItem(id) {
    setCarrinho((prev) => prev.filter((item) => item.id !== id));
  }

  function limparCarrinho() {
    setCarrinho([]);
  }

  const total = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0
  );

  return (
    <StoreContext.Provider
      value={{ carrinho, addToCarrinho, removerItem, limparCarrinho, total }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
