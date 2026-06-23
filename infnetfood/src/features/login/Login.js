import React, { useState } from "react";
import {StyleSheet } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import ThemedButton from "../../components/core/ThemedButton";
import ThemedTextInput from "../../components/core/ThemedTextInput";

import { useTheme } from "../../context/ThemeContext";

import { setLoggedIn } from "../../storage/auth";

export default function Login({ navigation }) {
  const { theme } = useTheme();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleLogin = async () => {
    if (!email || !senha) {
      setErro("Preencha todos os campos");
      return;
    }

    if (email === "admin@admin.com" && senha === "admin123") {
      await setLoggedIn(true);
      navigation.replace("AppTabs");
      return;
    }

    if (email.includes("@") && senha.length >= 3) {
      await setLoggedIn(true);
      navigation.replace("AppTabs");
      return;
    }

    setErro("E-mail ou senha inválidos");
  };

  return (
    <ThemedView style={{ padding: 20, paddingTop: 60 }}>
      <ThemedText style={styles.title}>Login</ThemedText>

      <ThemedTextInput
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
      />

      <ThemedTextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      {erro ? (
        <ThemedText style={{ color: "red", marginBottom: 10 }}>{erro}</ThemedText>
      ) : null}

      <ThemedButton title="Entrar" onPress={handleLogin} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
  }
});
