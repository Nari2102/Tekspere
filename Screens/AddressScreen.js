import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function AddressScreen({ navigation, route }) {
  const payment = route?.params?.payment ?? "";


  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [address3, setAddress3] = useState("");
  const [address4, setAddress4] = useState("");
  const [address5, setAddress5] = useState("");

  // VALIDATIONS
  const isAddress1Valid = /^[A-Za-z0-9]+$/.test(address1);
  const isAddress2Valid = /^[A-Za-z]+(?:\s[A-Za-z]+)$/.test(address2);
  const isAddress3Valid = /^[A-Za-z]+(?:\s[A-Za-z]+){2}$/.test(address3);
  const isAddress4Valid = /^[A-Za-z]+$/.test(address4);
  const isAddress5Valid = /^[0-9]{6}$/.test(address5);

  const allValid =
    isAddress1Valid &&
    isAddress2Valid &&
    isAddress3Valid &&
    isAddress4Valid &&
    isAddress5Valid;

  // Function to determine border color
 const getBorderStyle = (value, isValid) => {
  if (value === "") return {}; // default border
  return isValid ? styles.validInput : styles.invalidInput;
};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery Address</Text>

      <TextInput
  style={[styles.input, getBorderStyle(address1, isAddress1Valid)]}
  placeholder="Door No. (one or two alphabet only & one or two numbers only)"
  value={address1}
  onChangeText={setAddress1}
/>
{!isAddress1Valid && address1 !== "" && (
  <Text style={styles.error}>Door No must contain both letters and numbers</Text>
)}


      <TextInput
        style={[styles.input, getBorderStyle(address2, isAddress2Valid)]}
        placeholder="Street (2 alphabet words)"
        value={address2}
        onChangeText={setAddress2}
      />
      {!isAddress2Valid && address2 !== "" && (
        <Text style={styles.error}>Street must be exactly 2 alphabet words</Text>
      )}

      <TextInput
        style={[styles.input, getBorderStyle(address3, isAddress3Valid)]}
        placeholder="Nearby Location (3 alphabet words)"
        value={address3}
        onChangeText={setAddress3}
      />
      {!isAddress3Valid && address3 !== "" && (
        <Text style={styles.error}>Nearby Location must be exactly 3 alphabet words</Text>
      )}

      <TextInput
        style={[styles.input, getBorderStyle(address4, isAddress4Valid)]}
        placeholder="Village (1  word)"
        value={address4}
        onChangeText={setAddress4}
      />
      {!isAddress4Valid && address4 !== "" && (
        <Text style={styles.error}>Village must be 1 alphabet word</Text>
      )}

      <TextInput
        style={[styles.input, getBorderStyle(address5, isAddress5Valid)]}
        placeholder="Pin Code (6 digits)"
        value={address5}
        onChangeText={setAddress5}
        keyboardType="numeric"
      />
      {!isAddress5Valid && address5 !== "" && (
        <Text style={styles.error}>Pin Code must be exactly 6 digits</Text>
      )}

      <TouchableOpacity
        disabled={!allValid}
        style={[styles.nextBtn, !allValid && { opacity: 0.5 }]}
        onPress={() =>
          navigation.navigate("Payment", {
          payment,
          address1,
          address2,
          address3,
          address4,
          address5,
          
          extraCharges: payment === "cod" ? 50 : 0,
          })

        }
      >
        <Text style={styles.nextText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", top: 20 },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 15,
    borderRadius: 10,
    minHeight: 60,
    fontSize: 16,
    marginTop: 10,
  },
  validInput: {
    borderColor: "green",
  },
  invalidInput: {
    borderColor: "red",
  },
  error: {
    color: "red",
    fontSize: 13,
    marginLeft: 5,
    marginTop: 3,
  },
  nextBtn: {
    marginTop: 40,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  nextText: { color: "white", fontSize: 18, fontWeight: "700" },
});
