import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./CameraStyle";
import { FavouriteContext } from "../Contest/FavouriteContest";

export default function CamerasScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");

  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };

  const products = [
  {
  id: 304,
  name: "Canon 1500D",
  price: "42,999",

  image: require("../assets/Camers/Canon/1500d-canon.webp"),
},
{
  id: 305,
  name: "Canon EOS 7",
  price: "59,999",
  
  image: require("../assets/Camers/Canon/canon-eos-7.webp"),
},
{
  id: 306,
  name: "Canon EOS 10",
  price: "69,999",
  
  image: require("../assets/Camers/Canon/eos-10-canon.webp"),
},
{
  id: 307,
  name: "Canon EOS R6 Mark II",
  price: "1,89,999",
  
  image: require("../assets/Camers/Canon/eosr6-mark-II-canon-original.webp"),
},
{
  id: 308,
  name: "Canon M50",
  price: "58,999",
  
  image: require("../assets/Camers/Canon/M50-canon.webp"),
},
{
  id: 309,
  name: "Canon R50",
  price: "74,999",
  
  image: require("../assets/Camers/Canon/r50-canon.webp"),
},
{
  id: 310,
  name: "Canon R100",
  price: "49,999",
  
  image: require("../assets/Camers/Canon/R100-canon.webp"),
},
{
  id: 311,
  name: "Nikon D7500 Original",
  price: "79,999",

  image: require("../assets/Camers/Nikon/D7500-nikon-original.webp"),
},
{
  id: 312,
  name: "Nikon 9 DZ",
  price: "1,99,999",
  
  image: require("../assets/Camers/Nikon/9-dz-nikon.webp"),
},
{
  id: 313,
  name: "Nikon 50",
  price: "52,999",
  
  image: require("../assets/Camers/Nikon/50-nikon.webp"),
},
{
  id: 314,
  name: "Nikon Z5 Body",
  price: "1,14,999",
  
  image: require("../assets/Camers/Nikon/body-z5-nikonva.webp"),
},
{
  id: 315,
  name: "Nikon D7500",
  price: "78,999",
  
  image: require("../assets/Camers/Nikon/D7500-nikon-original.webp"),
},
{
  id: 316,
  name: "Nikon Z30",
  price: "49,999",

  image: require("../assets/Camers/Nikon/z30-nikon.webp"),
},
{
  id: 317,
  name: "Nikon Z50 Mark II",
  price: "69,999",
  
  image: require("../assets/Camers/Nikon/z50-mark-II-nikon.webp"),
},
{
  id: 318,
  name: "Sony Camera Model 1",
  price: "54,999",
  
  image: require("../assets/Camers/Sony/shopping (1).webp"),
},
{
  id: 319,
  name: "Sony Camera Model 2",
  price: "58,999",
  
  image: require("../assets/Camers/Sony/shopping (2).webp"),
},
{
  id: 320,
  name: "Sony Camera Model 3",
  price: "63,999",
  
  image: require("../assets/Camers/Sony/shopping (3).webp"),
},
{
  id: 321,
  name: "Sony Camera Model 4",
  price: "72,999",
  
  image: require("../assets/Camers/Sony/shopping (4).webp"),
},
{
  id: 322,
  name: "Sony Camera Model 5",
  price: "48,999",

  image: require("../assets/Camers/Sony/shopping.webp"),
},

];
const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Camera's</Text>
      </View>

      {/* ---------- SEARCH BAR ---------- */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={22} color="gray" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search mobiles..."
            value={searchText}
            onChangeText={setSearchText}
          />
        </View>
      </View>

      {/* ---------- PRODUCTS LIST ---------- */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.productsWrapper}>
          {filteredProducts.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.card}
              onPress={() =>
                navigation.navigate("ProductDetails", { product: item })
              }
            >
              {/* Favorite Icon */}
              <TouchableOpacity
                onPress={() => toggleFavourite(item)}
                style={styles.favIcons}
              >
                <Ionicons
                  name={isFavourite(item.id) ? "heart" : "heart-outline"}
                  size={24}
                  color={isFavourite(item.id) ? "red" : "gray"}
                />
              </TouchableOpacity>

              <Image source={item.image} style={styles.productImage} />

              <Text style={styles.productName}>{item.name}</Text>

              <Text style={styles.productPrice}>₹ {item.price}</Text>

              <Text style={styles.productDiscount}>
                {item.discount} 
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
