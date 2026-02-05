import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function OrdersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Orders</Text>

      <Text>No orders yet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 30, },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20,top:20, },
});
