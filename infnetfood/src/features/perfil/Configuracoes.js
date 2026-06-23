import React from "react";
import { View, Switch } from "react-native";
import ThemedView from "../../components/core/ThemedView";
import ThemedText from "../../components/core/ThemedText";
import { useTheme } from "../../context/ThemeContext";

export default function Configuracoes() {
  const { isDarkMode, toggleTheme, theme } = useTheme();

  return (
    <ThemedView style={{ padding: 20, paddingTop: 60 }}>
      <ThemedText style={{ fontSize: 26, fontWeight: "bold", marginBottom: 20 }}>
        Configurações
      </ThemedText>

      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
        <ThemedText style={{ fontSize: 18 }}>Modo Escuro</ThemedText>

        <Switch
          value={isDarkMode}
          onValueChange={toggleTheme}
          thumbColor={isDarkMode ? theme.primary : "#f4f3f4"}
          trackColor={{ false: "#767577", true: theme.secondary }}
        />
      </View>
    </ThemedView>
  );
}
