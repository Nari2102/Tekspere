import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from "react-native";

export default function AddAddressScreen() {
  const [address, setAddress] = useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Add Address</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter full address"
        multiline
        value={address}
        onChangeText={setAddress}
      />

      <TouchableOpacity style={styles.saveBtn}>
        <Text style={styles.saveText}>Save Address</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    height: 120,
    padding: 10,
    borderRadius: 10,
  },
  saveBtn: {
    marginTop: 20,
    backgroundColor: "red",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  saveText: { color: "#fff", fontSize: 18 },
});
