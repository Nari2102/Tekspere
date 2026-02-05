import React, { useContext } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { FavouriteContext } from "../Contest/FavouriteContest";
import { CartContext } from "../Contest/CartContest";
import { Ionicons } from "@expo/vector-icons";
import styles from "./FavouriteStyle";

export default function FavouriteScreen({ navigation }) {
  const { favourites, toggleFavourite } = useContext(FavouriteContext);
  const { addToCart } = useContext(CartContext);

  return (
    <ScrollView style={styles.container}>
      {favourites.length === 0 ? (
        
        <Text style={styles.noItemsText}>No favourite items yet</Text>
        
      ) 
      : (
        favourites.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.card}
            onPress={() =>
              navigation.navigate("ProductDetails", { product: item })
            }
          >
            {/* ROW - Image + Text */}
            <View style={styles.row}>
              <Image source={item.image} style={styles.image} />

              <View style={styles.textBox}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.price}>₹{item.price}</Text>
              </View>
            </View>

            {/* ACTION ICONS */}
            <View style={styles.iconRow}>
              
              {/* REMOVE FAV */}
              <TouchableOpacity
                onPress={() => toggleFavourite(item)}
                style={{ alignItems: "center" }}
              >
                <Ionicons name="heart" size={26} color="red" />
                <Text style={styles.Text}>Remove Fav</Text>
              </TouchableOpacity>

              {/* ADD TO CART + REMOVE FROM FAV */}
              <TouchableOpacity
                onPress={() => {
                  addToCart(item);      
                  toggleFavourite(item); // ✅ Remove from favourites
                }}
                style={{ alignItems: "center" }}
              >
                <Ionicons name="cart-outline" size={26} color="red" />
                <Text style={styles.Text}>Add to Cart</Text>
              </TouchableOpacity>

            </View>
          </TouchableOpacity>
        ))
      )}
    </ScrollView>
  );
}
