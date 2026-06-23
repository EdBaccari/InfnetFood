import React, { useEffect, useState } from "react";
import { View, Image, StyleSheet, ActivityIndicator } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";

export default function Restaurante({ route }) {
  const { restaurante } = route.params;
  const [itemMenu, setItemMenu] = useState(null);
  const [loading, setLoading] = useState(true);

  const enderecoMock = "Rua Exemplo, 123 - Centro, Rio de Janeiro";

  const itemMock = {
    name: "Cheeseburger Especial",
    dsc: "Pão brioche, carne 180g, queijo cheddar duplo, cebola caramelizada e molho da casa.",
    price: "29,90",
    img: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=800",
  };

  useEffect(() => {
    setTimeout(() => {
      setItemMenu(itemMock);
      setLoading(false);
    }, 600);
  }, []);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>{restaurante.nome}</ThemedText>
      <ThemedText style={styles.endereco}>{enderecoMock}</ThemedText>

      {loading ? (
        <ActivityIndicator size="large" style={{ marginTop: 40 }} />
      ) : (
        itemMenu && (
          <View style={styles.card}>
            <Image source={{ uri: itemMenu.img }} style={styles.img} />

            <ThemedText style={styles.itemNome}>{itemMenu.name}</ThemedText>
            <ThemedText style={styles.itemDesc}>{itemMenu.dsc}</ThemedText>
            <ThemedText style={styles.itemPreco}>R$ {itemMenu.price}</ThemedText>
          </View>
        )
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 20,
    paddingTop: 0,
    paddingBottom: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 4, 
  },
  endereco: {
    fontSize: 16,
    opacity: 0.7,
    marginBottom: 20, 
  },
  card: {
    marginTop: 10,
    borderRadius: 12,
    backgroundColor: "#fff2",
  },
  img: {
    width: "100%",
    height: 220, 
    borderRadius: 12,
    marginBottom: 14,
  },
  itemNome: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  itemDesc: {
    opacity: 0.8,
    marginBottom: 10,
  },
  itemPreco: {
    fontSize: 18,
    fontWeight: "bold",
  },
});

