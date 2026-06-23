import { View, Pressable, StyleSheet, Animated } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import ThemedText from "../core/ThemedText";
import { useStore } from "../../context/StoreContext";
import { useTheme } from "../../context/ThemeContext";
import { useEffect, useRef } from "react";

export default function HeaderCarrinho({ navigation }) {
  const { carrinho } = useStore();
  const { theme } = useTheme();

  const totalItens = carrinho.reduce((acc, item) => acc + item.quantidade, 0);

  const scaleAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (totalItens > 0) {
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.3,
          duration: 150,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [totalItens]);

  return (
    <View style={styles.container}>
      <Pressable onPress={() => navigation.navigate("CarrinhoCompra")}>
        <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
          <Ionicons name="cart-outline" size={28} color={theme.text} />

          {totalItens > 0 && (
            <View style={styles.badge}>
              <ThemedText style={styles.badgeText}>{totalItens}</ThemedText>
            </View>
          )}
        </Animated.View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingRight: 24,
    paddingTop: 16,
    paddingBottom: 8, 
    alignItems: "flex-end",
    justifyContent: "center",
    minHeight: 70,
    minWidth: 50
  },
  badge: {
    position: "absolute",
    bottom: -4, 
    backgroundColor: "tomato",
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
});
