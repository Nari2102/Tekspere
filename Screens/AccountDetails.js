import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AccountDetailsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Account Details</Text>

      <View style={styles.box}>
        <Text style={styles.label}>Name: Narayana</Text>
        <Text style={styles.label}>Email: Narayana@gmail.com</Text>
        <Text style={styles.label}>Phone: 9876543210</Text>
        <Text style={styles.label}>Gender: Male</Text>
        <Text style={styles.label}>Location:Hyderabad</Text>
        <Text style={styles.label}>House No:8-34/B</Text>
        <Text style={styles.label}>Pincode:534225</Text>
        <Text style={styles.label}>Area:Madhapur</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#ec7474ff",top:30, },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  box: {
    backgroundColor: "#f3f5f3ff",
    padding: 15,
    borderRadius: 10,
  },
  label: { fontSize: 18, marginBottom: 8 },
});
