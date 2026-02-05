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
import styles from "./HeadphonesStyle";
import { FavouriteContext } from "../Contest/FavouriteContest";

export default function HeadphonesScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");

  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };

  const products = [
{
  id: 273,
  name: "Boat BassHeads 900",
  price: "899",
  
  image: require("../assets/Headphones/Boat/boat-bassheads-900.webp"),
},
{
  id: 274,
  name: "Boat Rockerz 400",
  price: "1,199",
  
  image: require("../assets/Headphones/Boat/boat-rockerz-400.avif"),
},
{
  id: 275,
  name: "Boat Rockerz 430",
  price: "1,399",
  
  image: require("../assets/Headphones/Boat/boat-rockerz-430.webp"),
},
{
  id: 276,
  name: "Boat Rockerz 450",
  price: "1,499",
  
  image: require("../assets/Headphones/Boat/boat-rockerz-450.webp"),
},
{
  id: 277,
  name: "Boat Main 3",
  price: "1,699",
  
  image: require("../assets/Headphones/Boat/main-3.avif"),
},
{
  id: 278,
  name: "Boat Rockerz 255",
  price: "999",
  
  image: require("../assets/Headphones/Boat/rockerz-255.png"),
},
{
  id: 279,
  name: "Boat Rockerz 370",
  price: "1,099",
  
  image: require("../assets/Headphones/Boat/rockerz-370.png"),
},
{
  id: 280,
  name: "Bose AE2",
  price: "14,999",
  
  image: require("../assets/Headphones/Boss/bose-ae2-headphone.webp"),
},
{
  id: 281,
  name: "Bose Noise Cancelling 700",
  price: "29,999",
  
  image: require("../assets/Headphones/Boss/bose-noise-cancelling-700.webp"),
},
{
  id: 282,
  name: "Bose OE",
  price: "12,499",
  
  image: require("../assets/Headphones/Boss/bose-oe-headphone.webp"),
},
{
  id: 283,
  name: "Bose QuietComfort 35",
  price: "24,999",
  
  image: require("../assets/Headphones/Boss/bose-quietcomfort-35.webp"),
},
{
  id: 284,
  name: "Bose QuietComfort Headphones",
  price: "29,499",
  
  image: require("../assets/Headphones/Boss/Bose-QuietComfort-Headphones-bose.avif"),
},
{
  id: 285,
  name: "Bose QuietComfort Ultra",
  price: "34,999",
  
  image: require("../assets/Headphones/Boss/Bose-QuietComfort-Ultra-Headphones-bose.avif"),
},
{
  id: 286,
  name: "Bose SoundLink Wireless",
  price: "19,999",
  
  image: require("../assets/Headphones/Boss/bose-soundlink-wireless-headphone.webp"),
},
{
  id: 287,
  name: "Bose SoundTrue Wired",
  price: "6,999",
  
  image: require("../assets/Headphones/Boss/bose-soundlink-wireless-headphone.webp"),
},
{
  id: 288,
  name: "JBL E55BT",
  price: "6,499",
  
  image: require("../assets/Headphones/Jbl/jbl-e55bt.avif"),
},
{
  id: 289,
  name: "JBL Live 500",
  price: "7,999",
  
  image: require("../assets/Headphones/Jbl/jbl-live-500.webp"),
},
{
  id: 290,
  name: "JBL Live 650",
  price: "8,999",
  
  image: require("../assets/Headphones/Jbl/jbl-live-650.avif"),
},
{
  id: 291,
  name: "JBL T450",
  price: "1,199",
  
  image: require("../assets/Headphones/Jbl/jbl-t450.webp"),
},
{
  id: 292,
  name: "JBL T500",
  price: "1,499",
  
  image: require("../assets/Headphones/Jbl/jbl-live-500.webp"),
},
{
  id: 293,
  name: "JBL Tune 500",
  price: "1,799",
  
  image: require("../assets/Headphones/Jbl/jbl-tune-500.webp"),
},
{
  id: 294,
  name: "JBL 1",
  price: "999",
  
  image: require("../assets/Headphones/Jbl/JBL1.avif"),
},
{
  id: 295,
  name: "Sony MDR 1ADAC",
  price: "13,999",
  
  image: require("../assets/Headphones/Sony/sony-mdr-1adac.webp"),
},
{
  id: 296,
  name: "Sony MDR 10RC",
  price: "7,499",
  
  image: require("../assets/Headphones/Sony/sony-mdr-10rc.webp"),
},
{
  id: 297,
  name: "Sony MDR RF4000K",
  price: "5,499",
  
  image: require("../assets/Headphones/Sony/sony-mdr-rf4000k.webp"),
},
{
  id: 298,
  name: "Sony MDR XB650BT",
  price: "6,999",
  
  image: require("../assets/Headphones/Sony/sony-mdr-xb650bt.webp"),
},
{
  id: 299,
  name: "Sony MDR ZX110",
  price: "999",
  
  image: require("../assets/Headphones/Sony/sony-mdr-zx110.webp"),
},
{
  id: 300,
  name: "Sony MDR ZX110AP",
  price: "1,199",
  
  image: require("../assets/Headphones/Sony/sony-mdr-zx110ap.webp"),
},
{
  id: 301,
  name: "Sony WH 1000XM5",
  price: "29,999",
  
  image: require("../assets/Headphones/Sony/sony-WH-1000XM5.avif"),
},
{
  id: 302,
  name: "Sony WH CH520",
  price: "4,499",
  
  image: require("../assets/Headphones/Sony/Sony-WH-CH520.avif"),
},
{
  id: 303,
  name: "Sony WH CH720N",
  price: "8,999",
  
  image: require("../assets/Headphones/Sony/sony-wh-ch720n.avif"),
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
        <Text style={styles.headerTitle}>Headphone's</Text>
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
