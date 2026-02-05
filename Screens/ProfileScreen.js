import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={require("../assets/Profile.png.jpeg")}
          style={styles.avatar}
        />
        <Text style={styles.userName}>Narayana</Text>
      </View>

      {/* ACCOUNT SECTION */}
      <Text style={styles.sectionTitle}>Account</Text>

      <MenuItem
        icon="person"
        title="Account Details"
        onPress={() => navigation.navigate("AccountDetails")}
      />

      <MenuItem
        icon="cube-outline"
        title="My Orders"
        onPress={() => navigation.navigate("Orders")}
      />

      <MenuItem
        icon="heart-outline"
        title="Wishlist"
        onPress={() => navigation.navigate("Favourite")}
      />

      <MenuItem
        icon="cart-outline"
        title="My Cart"
        onPress={() => navigation.navigate("Cart")}
      />

      <MenuItem
        icon="location"
        title="Delivery Addresses"
      />

      <MenuItem
        icon="wallet-outline"
        title="My Credit (Wallet)"
      />

    
      <MenuItem
        icon="log-out-outline"
        title="Log Out"
        onPress={() => navigation.replace("SignIn")}  
      />

    </View>
  );
}

function MenuItem({ icon, title, onPress }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Ionicons name={icon} size={22} color="#444" />
      <Text style={styles.menuText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    backgroundColor: "#7e5f0bff",
    padding: 15,
    marginTop:35,
    alignItems: "flex-start",
  },

  avatar: { width: 80, height: 80, borderRadius: 50, backgroundColor: "#fff" },

  userName: { fontSize: 22, fontWeight: "600", color: "#fff", marginTop: 5 },

  sectionTitle: {
    marginTop: 10,
    marginLeft: 15,
    fontSize: 18,
    fontWeight: "bold",
  },

  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },

  menuText: {
    marginLeft: 15,
    fontSize: 16,
    color: "#333",
  },
});
