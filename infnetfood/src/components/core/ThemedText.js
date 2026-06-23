import React from "react";
import { Text } from "react-native";
import { useTheme } from "../../context/ThemeContext";

export default function ThemedText({ style, children, ...rest }) {
  const { theme } = useTheme();

  return (
    <Text
      style={[
        { color: theme.text, fontSize: 16 },
        style,
      ]}
      {...rest}
    >
      {children}
    </Text>
  );
}
