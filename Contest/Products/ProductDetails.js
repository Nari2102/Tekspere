import React, { useContext } from "react";
import { View, Text, Image, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { CartContext } from "../CartContest";
import { FavouriteContext } from "../FavouriteContest";
export default function ProductDetails({ route, navigation }) {
  const { product } = route.params;

  const { addToCart } = useContext(CartContext);   // ✅ ADDED
  const { addToFavourite } = useContext(FavouriteContext);

  return (
    <ScrollView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          padding: 15,
        }}
      >
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={28} color="black" />
        </TouchableOpacity>
        <Text
          style={{
            fontSize: 22,
            marginTop: 35,
            marginLeft: 15,
            fontWeight: "bold",
          }}
        >
          Product Details
        </Text>
      </View>

      {/* Product Image */}
      <Image
        source={product.image}
        style={{
          width: "100%",
          height: 320,
          resizeMode: "contain",
        }}
      />

      {/* Product Info */}
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 26, fontWeight: "bold" }}>{product.name}</Text>

        <Text style={{ fontSize: 22, marginVertical: 10, color: "#333" }}>
          ₹ {product.price}
        </Text>

        <Text style={{ fontSize: 16, color: "green" }}>{product.discount} </Text>

        <Text
          style={{
            marginTop: 20,
            fontSize: 16,
            lineHeight: 22,
            color: "#444",
          }}
        >
          This is a high-quality product with excellent performance. More
          description can be added here such as features, specs, camera,
          chipset, battery life, and display details.
        </Text>
          {/* ADD TO Favourite BUTTON */}
        <TouchableOpacity
          style={{
            backgroundColor: "#f33c3cff",
            padding: 15,
            borderRadius: 20,
            marginRight:250,
            top:47,
            alignItems: "center",
          }}
          onPress={() => {
            addToFavourite(product);   
            navigation.navigate("Home", {screen: "Favourite",});  
          }}
        >
          <Text style={{color: "#fff", fontSize: 12, fontWeight: "bold" }}>
            Add to Favourite</Text>
        </TouchableOpacity>
        {/* ADD TO CART BUTTON */}
        <TouchableOpacity
          style={{
            backgroundColor: "#007bff",
            padding: 15,
            borderRadius: 10,
            marginLeft:140,
            top:0,
            alignItems: "center",
          }}
          onPress={() => {
            addToCart(product);   
            navigation.navigate("Home", {screen: "Cart",});
  
          }}
        >
          <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
            Add to Cart
          </Text>
          
        </TouchableOpacity>
        
      </View>
    </ScrollView>
  );
}
