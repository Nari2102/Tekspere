import React, { useContext } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { CartContext } from "../Contest/CartContest";
import { Ionicons } from "@expo/vector-icons";
import styles from "./CartStyle";

export default function CartScreen({ navigation }) {
  const { cartItems, removeFromCart, increaseQty, decreaseQty } =
    useContext(CartContext);

  // Convert price string to number & calculate total
  const totalAmount = cartItems.reduce(
    (sum, item) =>
      sum +
      Number(item.price.replace(/,/g, "")) * item.quantity,
    0
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      
      {/* MAIN SCROLLVIEW (Fixed with paddingBottom) */}
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.HeadderText}></Text>

        {cartItems.length === 0 ? (
          <Text style={styles.emptyText}>Cart is empty</Text>
        ) : (
          cartItems.map((item) => (
            
            /* 👉 ADDED ONLY THIS WRAPPER */
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              activeOpacity={0.8}
              onPress={() =>
                navigation.navigate("ProductDetails", { product: item })
              }
            >
              <View style={styles.row}>
                <Image source={item.image} style={styles.image} />

                <View style={styles.infoBox}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>₹{item.price}</Text>

                  {/* Quantity Buttons */}
                  <View style={styles.qtyRow}>
                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => decreaseQty(item.id)}
                    >
                      <Text style={styles.qtyText}>-</Text>
                    </TouchableOpacity>

                    <Text style={styles.qtyNumber}>{item.quantity}</Text>

                    <TouchableOpacity
                      style={styles.qtyBtn}
                      onPress={() => increaseQty(item.id)}
                    >
                      <Text style={styles.qtyText}>+</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Item Total */}
                  <Text style={styles.totalText}>
                    Total: ₹
                    {Number(item.price.replace(/,/g, "")) *
                      item.quantity}
                  </Text>
                </View>
              </View>

              {/* Remove */}
              <TouchableOpacity
                onPress={() => removeFromCart(item.id)}
                style={styles.removeRow}
              >
                <Ionicons name="trash" size={24} color="red" />
                <Text style={styles.removeText}>Remove</Text>
              </TouchableOpacity>
            </TouchableOpacity>

          ))
        )}
      </ScrollView>

      {/* BOTTOM BAR */}
      {cartItems.length > 0 && (
        <View style={styles.bottomBar}>
          <Text style={styles.totalAmountText}>
            Total Amount: ₹{totalAmount}
          </Text>

          <TouchableOpacity
            style={styles.paymentBtn}
            onPress={() => navigation.navigate("Address", { payment: null })}

          >
            <Text style={styles.paymentText}>Go To Payment</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}
