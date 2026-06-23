import React, { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import ThemedScrollView from "../../components/core/ThemedScrollView";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import ThemedButton from "../../components/core/ThemedButton";

import { useTheme } from "../../context/ThemeContext";
import { useStore } from "../../context/StoreContext";

export default function DetalheProdutos({ route, navigation }) {
  const { theme } = useTheme();
  const { addToCarrinho } = useStore();
  const { produto } = route.params;

  const [quantidade, setQuantidade] = useState(1);

  const aumentar = () => setQuantidade((q) => q + 1);
  const diminuir = () => {
    if (quantidade > 1) setQuantidade((q) => q - 1);
  };

  const handleAddCarrinho = () => {
    console.log("Adicionado ao carrinho:", {
      ...produto,
      quantidade,
    });

    addToCarrinho(produto, quantidade);
    navigation.navigate("Carrinho");
  };

  return (
    <ThemedView style={{ padding: 20, paddingTop: 60 }}>
      <ThemedScrollView>
        <Image source={{ uri: produto.img }} style={styles.img} />

        <ThemedText style={styles.nome}>{produto.nome}</ThemedText>
        <ThemedText style={styles.preco}>R$ {produto.preco.toFixed(2)}</ThemedText>

        <ThemedText style={styles.desc}>
          Uma deliciosa opção para sua refeição.  
          (Descrição mockada)
        </ThemedText>

        <View style={styles.qtdContainer}>
          <Pressable onPress={diminuir} style={[styles.qtdBtn, { borderColor: theme.text }]}>
            <ThemedText style={styles.qtdBtnText}>-</ThemedText>
          </Pressable>

          <ThemedText style={styles.qtd}>{quantidade}</ThemedText>

          <Pressable onPress={aumentar} style={[styles.qtdBtn, { borderColor: theme.text }]}>
            <ThemedText style={styles.qtdBtnText}>+</ThemedText>
          </Pressable>
        </View>

        <ThemedButton
          title="Adicionar ao Carrinho"
          onPress={handleAddCarrinho}
          style={{ marginTop: 20 }}
        />
      </ThemedScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  img: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  nome: {
    fontSize: 26,
    fontWeight: "bold",
  },
  preco: {
    fontSize: 20,
    marginTop: 6,
    marginBottom: 16,
  },
  desc: {
    fontSize: 16,
    marginBottom: 25,
  },
  qtdContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  qtdBtn: {
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  qtdBtnText: {
    fontSize: 22,
    fontWeight: "bold",
  },
  qtd: {
    fontSize: 20,
    fontWeight: "600",
  },
});
