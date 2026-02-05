import React, { useContext, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CartContext } from "../Contest/CartContest";

export default function SuccessScreen({ navigation }) {
  const { clearCart } = useContext(CartContext);

  // Clear cart automatically when screen opens
  useEffect(() => {
    clearCart();
  }, []);

  return (
    <View style={styles.container}>
      <Ionicons name="checkmark-circle" size={120} color="green" />

      <Text style={styles.title}>Order Placed Successfully!</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate("Home", { screen: "Cart" })}
      >
        <Text style={styles.btnText}>Back to CartScreen</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },

  title: { fontSize: 26, fontWeight: "700", marginTop: 20 },

  btn: {
    marginTop: 40,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    width: "60%",
    alignItems: "center",
  },

  btnText: { color: "white", fontSize: 18, fontWeight: "700" },
});
