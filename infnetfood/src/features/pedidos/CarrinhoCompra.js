import React from "react";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import ThemedButton from "../../components/core/ThemedButton";
import { useStore } from "../../context/StoreContext";
import { useTheme } from "../../context/ThemeContext";

export default function CarrinhoCompra({ navigation }) {
  const { carrinho, removerItem, total } = useStore();
  const { theme } = useTheme();

  const renderItem = ({ item }) => (
    <View style={[styles.card, { borderColor: theme.text }]}>
      <View style={{ flex: 1 }}>
        <ThemedText style={styles.nome}>{item.nome}</ThemedText>
        <ThemedText style={styles.qtd}>Qtd: {item.quantidade}</ThemedText>
        <ThemedText style={styles.preco}>
          R$ {(item.preco * item.quantidade).toFixed(2)}
        </ThemedText>
      </View>

      <Pressable onPress={() => removerItem(item.id)}>
        <ThemedText style={styles.remover}>Remover</ThemedText>
      </Pressable>
    </View>
  );

  return (
    <ThemedView style={{ flex: 1, padding: 20, paddingTop: 60 }}>
      <ThemedText style={styles.title}>Seu Carrinho</ThemedText>

      <FlatList
        data={carrinho}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <ThemedText style={{ marginTop: 20 }}>
            Seu carrinho está vazio.
          </ThemedText>
        }
        style={{ flex: 1 }}
      />

      {carrinho.length > 0 && (
        <View style={styles.footer}>
          <ThemedText style={styles.total}>
            Total: R$ {total.toFixed(2)}
          </ThemedText>

          <ThemedButton
            title="Finalizar Pedido"
            onPress={() => navigation.navigate("Checkout")}
            style={{ marginTop: 10 }}
          />
        </View>
      )}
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
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  nome: {
    fontSize: 18,
    fontWeight: "600",
  },
  qtd: {
    marginTop: 4,
  },
  preco: {
    marginTop: 4,
    fontWeight: "bold",
  },
  remover: {
    color: "tomato",
    fontWeight: "bold",
  },
  footer: {
    paddingVertical: 10,
  },
  total: {
    fontSize: 22,
    fontWeight: "bold",
  },
});
