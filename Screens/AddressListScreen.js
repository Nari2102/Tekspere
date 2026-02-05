import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

export default function AddressListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Addresses</Text>

      <View style={styles.addressBox}>
        <Text style={styles.addressText}>Home - Hyderabad</Text>
        <Text>Flat No 202, Block A</Text>
      </View>

      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate("AddAddress")}
      >
        <Text style={styles.addText}>+ Add New Address</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  addressBox: {
    padding: 15,
    backgroundColor: "#eee",
    borderRadius: 10,
    marginBottom: 15,
  },
  addressText: { fontSize: 16, fontWeight: "600" },
  addBtn: {
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  addText: { color: "#fff", fontSize: 16 },
});
