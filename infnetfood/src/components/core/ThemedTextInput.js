import React from "react";
import { TextInput, StyleSheet } from "react-native";
import { useTheme } from "../../context/ThemeContext";

export default function ThemedTextInput({
  style,
  value,
  onChangeText,
  placeholder,
  secureTextEntry,
  ...rest
}) {
  const { theme } = useTheme();

  return (
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={theme.text + "88"}
      secureTextEntry={secureTextEntry}
      style={[
        styles.input,
        { borderColor: theme.text, color: theme.text },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    fontSize: 16,
  },
});
