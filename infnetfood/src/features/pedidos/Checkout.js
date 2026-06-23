import React, { useState } from "react";
import { StyleSheet, TextInput, View, Pressable } from "react-native";

import ThemedScrollView from "../../components/core/ThemedScrollView";
import ThemedText from "../../components/core/ThemedText";
import ThemedButton from "../../components/core/ThemedButton";

import { useStore } from "../../context/StoreContext";
import { useTheme } from "../../context/ThemeContext";

import { enviarNotificacao } from "../../utils/notificacoes";

export default function Checkout({ navigation }) {
  const { carrinho, total, limparCarrinho } = useStore();
  const { theme } = useTheme();

  const [endereco, setEndereco] = useState("");
  const [pagamento, setPagamento] = useState("");

  const [erro, setErro] = useState("");

  const validar = () => {
    if (!endereco.trim() || !pagamento.trim()) {
      setErro("Preencha todos os campos obrigatórios.");
      return false;
    }
    setErro("");
    return true;
  };

  const finalizarPedido = () => {
    if (!validar()) return;

    enviarNotificacao("Pedido recebido!", "Estamos preparando seu pedido.", 1);

    enviarNotificacao("Pedido em preparo", "Seu pedido está quase pronto!", 10);
    enviarNotificacao("Pedido saiu para entrega", "O entregador está a caminho!", 20);
    enviarNotificacao("Pedido entregue", "Obrigado pela preferência!", 30);

    limparCarrinho();
    navigation.navigate("Pedidos");
  };

  return (
    <ThemedScrollView>
      <ThemedText style={styles.title}>Checkout</ThemedText>

      <View style={styles.box}>
        <ThemedText style={styles.label}>Resumo do Pedido</ThemedText>
        <ThemedText>Itens: {carrinho.length}</ThemedText>
        <ThemedText>Total: R$ {total.toFixed(2)}</ThemedText>
      </View>

      <View style={styles.box}>
        <ThemedText style={styles.label}>Endereço de Entrega *</ThemedText>
        <TextInput
          placeholder="Rua, número, bairro..."
          placeholderTextColor={theme.text + "88"}
          value={endereco}
          onChangeText={setEndereco}
          style={[styles.input, { borderColor: theme.text, color: theme.text }]}
        />
      </View>

      <View style={styles.box}>
        <ThemedText style={styles.label}>Método de Pagamento *</ThemedText>

        <Pressable onPress={() => setPagamento("Cartão")} style={styles.option}>
          <ThemedText
            style={{
              color: pagamento === "Cartão" ? theme.primary : theme.text,
              fontWeight: pagamento === "Cartão" ? "bold" : "normal",
            }}
          >
            Cartão de Crédito
          </ThemedText>
        </Pressable>

        <Pressable onPress={() => setPagamento("Pix")} style={styles.option}>
          <ThemedText
            style={{
              color: pagamento === "Pix" ? theme.primary : theme.text,
              fontWeight: pagamento === "Pix" ? "bold" : "normal",
            }}
          >
            Pix
          </ThemedText>
        </Pressable>

        <Pressable onPress={() => setPagamento("Dinheiro")} style={styles.option}>
          <ThemedText
            style={{
              color: pagamento === "Dinheiro" ? theme.primary : theme.text,
              fontWeight: pagamento === "Dinheiro" ? "bold" : "normal",
            }}
          >
            Dinheiro
          </ThemedText>
        </Pressable>
      </View>

      {erro ? <ThemedText style={styles.erro}>{erro}</ThemedText> : null}

      <ThemedButton
        title="Finalizar Pedido"
        onPress={finalizarPedido}
        style={{ marginTop: 20 }}
      />
    </ThemedScrollView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
  },
  box: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  option: {
    paddingVertical: 8,
  },
  erro: {
    color: "tomato",
    marginTop: -10,
    marginBottom: 10,
    fontWeight: "bold",
  },
});
