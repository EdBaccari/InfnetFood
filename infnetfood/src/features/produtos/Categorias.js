import React from "react";
import { FlatList, Pressable, StyleSheet } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import { useTheme } from "../../context/ThemeContext";

export default function Categorias({ navigation }) {
  const { theme } = useTheme();

  const categorias = [
    { id: "1", nome: "Lanches" },
    { id: "2", nome: "Bebidas" },
    { id: "3", nome: "Sobremesas" },
    { id: "4", nome: "Pratos Quentes" },
    { id: "5", nome: "Saladas" },
    { id: "6", nome: "Massas" },
  ];

  const renderItem = ({ item }) => (
    <Pressable
      style={[styles.card, { borderColor: theme.text }]}
      onPress={() => navigation.navigate("Produtos", { categoria: item })}
    >
      <ThemedText style={styles.cardText}>{item.nome}</ThemedText>
    </Pressable>
  );

  return (
    <ThemedView style={{ padding: 20 }}>
      <ThemedText style={styles.title}>Categorias</ThemedText>

      <FlatList
        data={categorias}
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
    padding: 18,
    marginBottom: 12,
  },
  cardText: {
    fontSize: 18,
    fontWeight: "500",
  },
});
