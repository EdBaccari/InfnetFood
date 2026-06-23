import React, { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import { useTheme } from "../../context/ThemeContext";

export default function Pedidos() {
  const { theme } = useTheme();

  const [pedidos] = useState([
    {
      id: "1",
      data: "22/02/2025",
      status: "Em preparo",
      total: 58.90,
      itens: 3,
    },
    {
      id: "2",
      data: "20/02/2025",
      status: "Entregue",
      total: 32.50,
      itens: 1,
    },
    {
      id: "3",
      data: "18/02/2025",
      status: "Cancelado",
      total: 0,
      itens: 2,
    },
  ]);

  const renderItem = ({ item }) => (
    <View style={[styles.card, { borderColor: theme.text }]}>
      <ThemedText style={styles.id}>Pedido #{item.id}</ThemedText>
      <ThemedText style={styles.data}>{item.data}</ThemedText>

      <ThemedText style={[styles.status, getStatusStyle(item.status)]}>
        {item.status}
      </ThemedText>

      <ThemedText style={styles.total}>
        Total: R$ {item.total.toFixed(2)}
      </ThemedText>

      <ThemedText style={styles.itens}>
        {item.itens} itens
      </ThemedText>
    </View>
  );

  return (
    <ThemedView style={{ flex: 1, padding: 20}}>
      <ThemedText style={styles.title}>Meus Pedidos</ThemedText>

      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <ThemedText style={{ marginTop: 20 }}>
            Você ainda não fez nenhum pedido.
          </ThemedText>
        }
      />
    </ThemedView>
  );
}

function getStatusStyle(status) {
  switch (status) {
    case "Em preparo":
      return { color: "orange" };
    case "Entregue":
      return { color: "green" };
    case "Cancelado":
      return { color: "red" };
    default:
      return {};
  }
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
  id: {
    fontSize: 18,
    fontWeight: "bold",
  },
  data: {
    marginTop: 4,
    fontSize: 14,
    opacity: 0.7,
  },
  status: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: "600",
  },
  total: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
  itens: {
    marginTop: 4,
    fontSize: 14,
  },
});
