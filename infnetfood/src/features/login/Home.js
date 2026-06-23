import React from "react";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import ThemedButton from "../../components/core/ThemedButton";

export default function Home({ navigation }) {
  return (
    <ThemedView style={{ padding: 20 }}>
      <ThemedText style={{ fontSize: 26, fontWeight: "bold", marginBottom: 20 }}>
        Bem-vindo ao InfnetFood
      </ThemedText>

      <ThemedText style={{ marginBottom: 40 }}>
        Clique abaixo para acessar a tela de Login
      </ThemedText>

      <ThemedButton
        title="Ir para Login"
        onPress={() => navigation.navigate("Login")}
      />
    </ThemedView>
  );
}
