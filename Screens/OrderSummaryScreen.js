import React, { useContext } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { CartContext } from "../Contest/CartContest";

export default function OrderSummaryScreen({ navigation, route }) {
  const { payment, address1,address2,address3,address4,address5 } = route.params;
  const { cartItems } = useContext(CartContext);

  const total = cartItems.reduce(
    (sum, item) =>
      sum + Number(item.price.replace(/,/g, "")) * item.quantity,
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Order Summary</Text>

      <Text style={styles.text}>Payment Method: {payment.toUpperCase()}</Text>
      <Text style={styles.text}>Door No: {address1}</Text>
      <Text style={styles.text}>Street: {address2}</Text>
      <Text style={styles.text}>Nearby Location: {address3}</Text>
      <Text style={styles.text}>Village: {address4}</Text>
      <Text style={styles.text}>Pin Code: {address5}</Text>

      <Text style={styles.total}>Total: ₹{total}</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.navigate("Success")}
      >
        <Text style={styles.btnText}>Place Order</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", top:20, },

  title: { fontSize: 28, fontWeight: "700", marginBottom: 25 },

  text: { fontSize: 18, marginBottom: 15 },

  total: { fontSize: 22, fontWeight: "700", marginTop: 20 },

  btn: {
    marginTop: 40,
    backgroundColor: "green",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  btnText: { color: "white", fontSize: 18, fontWeight: "700" },
});
