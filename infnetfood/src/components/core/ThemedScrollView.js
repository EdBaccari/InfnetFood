import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import { useTheme } from "../../context/ThemeContext";

export default function ThemedScrollView({ children, style, contentContainerStyle }) {
  const { theme } = useTheme();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.background }, style]}
      contentContainerStyle={[styles.content, contentContainerStyle]}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
});
