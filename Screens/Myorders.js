import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function MyOrdersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      <View style={styles.orderBox}>
        <Text style={styles.item}>📦 Order #12345</Text>
        <Text style={styles.item}>Status: Delivered</Text>
      </View>

      <View style={styles.orderBox}>
        <Text style={styles.item}>📦 Order #67890</Text>
        <Text style={styles.item}>Status: In Transit</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", top:20, },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  orderBox: {
    backgroundColor: "#f7f7f7",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  item: { fontSize: 18, marginBottom: 5 },
});
