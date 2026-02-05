import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet,TextInput, } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function PaymentScreen({ navigation }) {
  const [payment, setPayment] = useState(null);
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [verified, setVerified] = useState(false);
  const [timer, setTimer] = useState(5);
  const isUpiValid = /^((\d{10}|[a-z]+)@(ybl|sbi|okicici|oksbi|okaxis|upi|Paytm|ibl|pnb|jio))$/i.test(upiId);
  const isCardNumberValid = /^[0-9]{16}$/.test(cardNumber);
  const isExpiryValid = /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry);
  const isCvvValid = /^[0-9]{3}$/.test(cvv);

 const startVerification = () => {
  setTimer(5);
  let count = 5;

  const interval = setInterval(() => {
    count -= 1;
    setTimer(count);

    if (count === 0) {
      clearInterval(interval);
      setVerified(true);

      navigation.navigate("OrderSummary", {
        payment,
        upiId,
        cardNumber,
        extraCharges: payment === "cod" ? 50 : 0,
      });
    }
  }, 1000);
};


  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Payment Method</Text>

          {/* PAYMENT OPTIONS */}
      <TouchableOpacity
        style={[styles.option, payment === "upi" && styles.active]}
        onPress={() => {
          setPayment("upi");
          setVerified(false);
        }}
      >
        <Ionicons name="logo-google" size={28} color="black" />
        <Text style={styles.optionText}>UPI</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.option, payment === "card" && styles.active]}
        onPress={() => {
          setPayment("card");
          setVerified(false);
        }}
      >
        <Ionicons name="card" size={28} color="black" />
        <Text style={styles.optionText}>Credit / Debit Card</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.option, payment === "cod" && styles.active]}
        onPress={() => {
          setPayment("cod");
          setVerified(true); // COD auto verified
        }}
      >
        <Ionicons name="cash" size={28} color="black" />
        <Text style={styles.optionText}>Cash on Delivery (COD)</Text>
      </TouchableOpacity>

    {/* UPI BOX */}
{payment === "upi" && (
  <View style={styles.box}>
    <Text style={styles.label}>Enter UPI ID</Text>

    <TextInput
      style={[
        styles.input,
        upiId !== "" && !isUpiValid && { borderColor: "red" },
        upiId !== "" && isUpiValid && { borderColor: "green" }
      ]}
      placeholder="example@upi"
      value={upiId}
      onChangeText={setUpiId}
      autoCapitalize="none"
    />

    {/* Error message */}
    {upiId !== "" && !isUpiValid && (
      <Text style={styles.error}>
        UPI must be 10 digits or lowercase letters + @ybl / @sbi etc.
      </Text>
    )}

    {!verified ? (
      <TouchableOpacity
        style={[styles.verifyBtn, !isUpiValid && { opacity: 0.5 }]}
        disabled={!isUpiValid}
        onPress={startVerification}
      >
        <Text style={styles.verifyText}>Verify ✔</Text>
      </TouchableOpacity>
    ) : (
      <Text style={styles.verified}>✓ UPI Verified</Text>
    )}
  </View>
)}
{/* Card Box */}
{payment === "card" && (
  <View style={styles.box}>

    {/* CARD NUMBER */}
    <Text style={styles.label}>Card Number</Text>
    <TextInput
      style={[
        styles.input,
        cardNumber !== "" && !isCardNumberValid && { borderColor: "red" },
        cardNumber !== "" && isCardNumberValid && { borderColor: "green" }
      ]}
      placeholder="xxxx xxxx xxxx xxxx"
      keyboardType="numeric"
      maxLength={16}
      value={cardNumber}
      onChangeText={(text) => setCardNumber(text.replace(/[^0-9]/g, ""))}
    />

    {cardNumber !== "" && !isCardNumberValid && (
      <Text style={styles.error}>Card number must contain exactly 16 digits.</Text>
    )}


    {/* EXPIRY DATE */}
    <Text style={styles.label}>Expiry Date</Text>
    <TextInput
      style={[
        styles.input,
        expiry !== "" && !isExpiryValid && { borderColor: "red" },
        expiry !== "" && isExpiryValid && { borderColor: "green" }
      ]}
      placeholder="MM/YY"
      maxLength={5}
      value={expiry}
      onChangeText={(text) => {
        // Auto insert slash after MM
        if (text.length === 2 && expiry.length === 1) text += "/";
        setExpiry(text.replace(/[^0-9/]/g, ""));

      }}
    />

    {expiry !== "" && !isExpiryValid && (
      <Text style={styles.error}>Expiry must be in MM/YY format (01–12).</Text>
    )}


    {/* CVV */}
    <Text style={styles.label}>CVV</Text>
    <TextInput
      style={[
        styles.input,
        cvv !== "" && !isCvvValid && { borderColor: "red" },
        cvv !== "" && isCvvValid && { borderColor: "green" }
      ]}
      placeholder="123"
      keyboardType="numeric"
      maxLength={3}
      value={cvv}
      onChangeText={(text) => setCvv(text.replace(/[^0-9]/g, ""))}
    />

    {cvv !== "" && !isCvvValid && (
      <Text style={styles.error}>CVV must be exactly 3 digits.</Text>
    )}


    {/* VERIFY BUTTON */}
    {!verified ? (
      <TouchableOpacity
        style={[styles.verifyBtn, !(isCardNumberValid && isExpiryValid && isCvvValid) && { opacity: 0.5 }]}
        disabled={!(isCardNumberValid && isExpiryValid && isCvvValid)}
        onPress={startVerification}
      >
        <Text style={styles.verifyText}>Verify ✔</Text>
      </TouchableOpacity>
    ) : (
      <Text style={styles.verified}>✓ Card Verified</Text>
    )}

  </View>
)}

      {/* COD BOX */}
      {payment === "cod" && (
  <View style={styles.box}>
    <Text style={styles.label}>Cash on Delivery Charge: ₹50</Text>
    <Text style={styles.verified}>✓ COD Selected</Text>
  </View>
)}

        



      {/* NEXT BUTTON */}
    <TouchableOpacity
  disabled={!payment}
  style={[styles.nextBtn, !payment && { opacity: 0.5 }]}
  onPress={() =>
    navigation.navigate("OrderSummary", {
  payment,
  upiId: payment === "upi" ? upiId : null,
  cardNumber: payment === "card" ? cardNumber : null,
  extraCharges: payment === "cod" ? 50 : 0,
})}
  
>
  <Text style={styles.nextText}>Continue</Text>
</TouchableOpacity>


    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f9f9f9" },
  title: { fontSize: 26, fontWeight: "700", marginBottom: 55 ,top:30,},

  option: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    backgroundColor: "white",
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  active: { borderColor: "#007AFF", backgroundColor: "#e8f0ff" },

  optionText: { marginLeft: 15, fontSize: 18 },

  nextBtn: {
    marginTop: 40,
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  nextText: { color: "white", fontSize: 18, fontWeight: "700" },

  box: {
  padding: 15,
  marginTop: 15,
  backgroundColor: "#f4f4f4",
  borderRadius: 10,
},

label: {
  fontSize: 16,
  fontWeight: "600",
  marginBottom: 6,
},

input: {
  borderWidth: 1,
  borderColor: "#ccc",
  padding: 10,
  borderRadius: 8,
  backgroundColor: "#fff",
  marginBottom: 12,
},

verifyBtn: {
  backgroundColor: "#54be6eff",
  padding: 12,
  borderRadius: 10,
  alignItems: "center",
  marginTop: 10,
},

verifyText: {
  color: "white",
  fontSize: 18,
  fontWeight: "700",
},
error: {
  color: "red",
  fontSize: 13,
  marginTop: 4,
},


verified: {
  color: "green",
  fontSize: 18,
  fontWeight: "700",
  marginTop: 10,
},

});
