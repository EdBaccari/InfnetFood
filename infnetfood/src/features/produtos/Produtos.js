import React from "react";
import { FlatList, Pressable, StyleSheet, Image } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import { useTheme } from "../../context/ThemeContext";

export default function Produtos({ route, navigation }) {
  const { theme } = useTheme();
  const { categoria } = route.params;

  const produtosMock = {
    Lanches: [
      { id: "1", nome: "Hambúrguer", preco: 25.9, img: "https://picsum.photos/200" },
      { id: "2", nome: "Cachorro-Quente", preco: 18.5, img: "https://picsum.photos/201" },
    ],
    Bebidas: [
      { id: "3", nome: "Refrigerante", preco: 6.0, img: "https://picsum.photos/202" },
      { id: "4", nome: "Suco Natural", preco: 9.5, img: "https://picsum.photos/203" },
    ],
    Sobremesas: [
      { id: "5", nome: "Pudim", preco: 12.0, img: "https://picsum.photos/204" },
      { id: "6", nome: "Mousse de Chocolate", preco: 14.0, img: "https://picsum.photos/205" },
    ],
    "Pratos Quentes": [
      { id: "7", nome: "Feijoada", preco: 32.0, img: "https://picsum.photos/206" },
      { id: "8", nome: "Strogonoff", preco: 29.0, img: "https://picsum.photos/207" },
    ],
    Saladas: [
      { id: "9", nome: "Salada Caesar", preco: 22.0, img: "https://picsum.photos/208" },
    ],
    Massas: [
      { id: "10", nome: "Macarrão à Bolonhesa", preco: 27.0, img: "https://picsum.photos/209" },
    ],
  };

  const produtos = produtosMock[categoria.nome] || [];

  const renderItem = ({ item }) => (
    <Pressable
      style={[styles.card, { borderColor: theme.text }]}
      onPress={() => navigation.navigate("DetalheProdutos", { produto: item })}
    >
      <Image source={{ uri: item.img }} style={styles.img} />

      <ThemedText style={styles.nome}>{item.nome}</ThemedText>
      <ThemedText style={styles.preco}>R$ {item.preco.toFixed(2)}</ThemedText>
    </Pressable>
  );

  return (
    <ThemedView style={{ padding: 20, paddingTop: 60 }}>
      <ThemedText style={styles.title}>
        {categoria.nome}
      </ThemedText>

      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  card: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  img: {
    width: "100%",
    height: 140,
    borderRadius: 8,
    marginBottom: 10,
  },
  nome: {
    fontSize: 18,
    fontWeight: "600",
  },
  preco: {
    fontSize: 16,
    marginTop: 4,
  },
});
