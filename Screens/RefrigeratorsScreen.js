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
import styles from "./RefrigeratorsStyle";
import { FavouriteContext } from "../Contest/FavouriteContest";
export default function RefrigeratorsScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");

  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };

  const products = [
  {
  id: 323,
  name: "Haier 185L",
  price: "15,999",
  
  image: require("../assets/Refrigerators/Haier/Haier 185L.png"),
},
{
  id: 324,
  name: "Haier 285L",
  price: "21,499",
  
  image: require("../assets/Refrigerators/Haier/Haier 285L.png"),
},
{
  id: 325,
  name: "Haier 630L Four Door",
  price: "62,999",
  
  image: require("../assets/Refrigerators/Haier/Haier 630L Four Door.png"),
},
{
  id: 326,
  name: "Haier Double Door",
  price: "28,999",
  
  image: require("../assets/Refrigerators/Haier/haier Double Door.png"),
},
{
  id: 327,
  name: "Haier Single Door",
  price: "12,999",
  
  image: require("../assets/Refrigerators/Haier/haier Single Door.png"),
},
{
  id: 328,
  name: "LG 210L Single Door",
  price: "17,499",
  
  image: require("../assets/Refrigerators/LG/Lg 210L single door.webp"),
},
{
  id: 329,
  name: "LG 242L Double Door",
  price: "23,999",
  
  image: require("../assets/Refrigerators/LG/LG 242L Double Door.webp"),
},
{
  id: 330,
  name: "LG 260L",
  price: "24,499",
  
  image: require("../assets/Refrigerators/LG/LG 260L.png"),
},
{
  id: 331,
  name: "LG 630L",
  price: "68,999",
  
  image: require("../assets/Refrigerators/LG/LG 630L.png"),
},
{
  id: 332,
  name: "LG 650L Four Doors",
  price: "72,999",
  
  image: require("../assets/Refrigerators/LG/LG 650L Four Doors.webp"),
},
{
  id: 333,
  name: "Samsung 183L",
  price: "14,999",
  
  image: require("../assets/Refrigerators/Samsung/Samsung 183L.png"),
},
{
  id: 334,
  name: "Samsung 236L",
  price: "20,999",
  
  image: require("../assets/Refrigerators/Samsung/Samsung 236L.png"),
},
{
  id: 335,
  name: "Samsung 530L",
  price: "57,999",
  
  image: require("../assets/Refrigerators/Samsung/Samsung 530L.png"),
},
{
  id: 336,
  name: "Samsung Four Door",
  price: "82,999",
  
  image: require("../assets/Refrigerators/Samsung/Samsung Four Door.png"),
},
{
  id: 337,
  name: "Samsung Triple Door",
  price: "48,999",
  
  image: require("../assets/Refrigerators/Samsung/Samsung Tripel Door.png"),
},
{
  id: 338,
  name: "Whirlpool 184L",
  price: "13,499",
  
  image: require("../assets/Refrigerators/Whirlpool/Whirlpool 184L.png"),
},
{
  id: 339,
  name: "Whirlpool 270L",
  price: "19,499",
  
  image: require("../assets/Refrigerators/Whirlpool/Whirlpool 270L.png"),
},
{
  id: 340,
  name: "Whirlpool 285L",
  price: "22,999",
  
  image: require("../assets/Refrigerators/Whirlpool/Whirlpool 285L.png"),
},
{
  id: 341,
  name: "Whirlpool 300L",
  price: "26,999",
  
  image: require("../assets/Refrigerators/Whirlpool/Whirlpool 300L.png"),
},
{
  id: 342,
  name: "Whirlpool 410L",
  price: "37,999",
  
  image: require("../assets/Refrigerators/Whirlpool/Whirlpool 410L.png"),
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
        <Text style={styles.headerTitle}>Refrigerator's</Text>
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
                style={styles.favIcon}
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
