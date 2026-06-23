import React from "react";
import { Pressable, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import ThemedButton from "../../components/core/ThemedButton";
import { useTheme } from "../../context/ThemeContext";

import { logout } from "../../storage/auth";

export default function Perfil({ navigation }) {
  const { theme } = useTheme();

  const usuario = {
    nome: "Eduardo Baccari",
    email: "eduardo@example.com",
    telefone: "(19) 99999-9999",
    cep: "13480-000",
    numero: "123",
  };

  const handleLogout = async () => {
    await logout();
    navigation.replace("Home");
  };

  return (
    <ThemedView style={{ padding: 20 }}>
      <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 12, marginBottom: 10 }}>
        <Pressable onPress={() => navigation.navigate("Configuracoes")}>
          <Ionicons name="settings-outline" size={28} color={theme.text} />
        </Pressable>

        <Pressable onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={28} color={theme.text} />
        </Pressable>
      </View>

      <ThemedText style={{ fontSize: 26, fontWeight: "bold", marginBottom: 20 }}>
        Meu Perfil
      </ThemedText>

      <ThemedText style={{ marginBottom: 8 }}>
        <ThemedText style={{ fontWeight: "bold" }}>Nome: </ThemedText>
        {usuario.nome}
      </ThemedText>

      <ThemedText style={{ marginBottom: 8 }}>
        <ThemedText style={{ fontWeight: "bold" }}>Email: </ThemedText>
        {usuario.email}
      </ThemedText>

      <ThemedText style={{ marginBottom: 8 }}>
        <ThemedText style={{ fontWeight: "bold" }}>Telefone: </ThemedText>
        {usuario.telefone}
      </ThemedText>

      <ThemedText style={{ marginBottom: 8 }}>
        <ThemedText style={{ fontWeight: "bold" }}>CEP: </ThemedText>
        {usuario.cep}
      </ThemedText>

      <ThemedText style={{ marginBottom: 20 }}>
        <ThemedText style={{ fontWeight: "bold" }}>Número: </ThemedText>
        {usuario.numero}
      </ThemedText>

      <ThemedButton
        title="Editar Perfil"
        onPress={() => alert("Função de editar ainda será implementada")}
      />
    </ThemedView>
  );
}
