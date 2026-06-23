import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { useTheme } from "../../context/ThemeContext";

export default function ThemedButton({ title, onPress, style, textStyle }) {
  const { theme } = useTheme();

  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.button,
        { backgroundColor: theme.primary },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: theme.text },
          textStyle,
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 8,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});
