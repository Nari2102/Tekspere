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
import styles from "./TvsStyle";
import { FavouriteContext } from "../Contest/FavouriteContest";

export default function TvsScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");

  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };

  const products = [
    {
  id: 224,
  name: "LG 43LM5650PTA 43-inch",
  price: "29,999",
  
  image: require("../assets/Tvs/LG/lg-43lm5650pta-43-in.webp"),
},
{
  id: 225,
  name: "LG AI TV UA8250 55-inch",
  price: "54,999",
  
  image: require("../assets/Tvs/LG/lg-ai-tv-ua8250-55-i.webp"),
},
{
  id: 226,
  name: "LG Evo AI C5 65-inch",
  price: "1,29,999",
  
  image: require("../assets/Tvs/LG/lg-evo-ai-c5-65-inch.webp"),
},
{
  id: 227,
  name: "LG Evo AI G5 97-inch",
  price: "4,99,999",
  
  image: require("../assets/Tvs/LG/lg-evo-ai-g5-97-inch.webp"),
},
{
  id: 228,
  name: "LG LR57 32-inch HD",
  price: "17,999",
  
  image: require("../assets/Tvs/LG/lg-lr57-32-inch-hd-r.webp"),
},
{
  id: 229,
  name: "LG Magnit 118-inch",
  price: "19,99,999",
  
  image: require("../assets/Tvs/LG/lg-magnit-118-inch-u.webp"),
},
{
  id: 230,
  name: "LG NanoCell Nano 85A",
  price: "84,999",
  
  image: require("../assets/Tvs/LG/lg-nanocell-nano-85a.webp"),
},
{
  id: 231,
  name: "LG QNED82 55-inch",
  price: "92,999",
  
  image: require("../assets/Tvs/LG/lg-qned82-55-inch-ul.webp"),
},
{
  id: 232,
  name: "LG UA8200 55-inch",
  price: "58,999",
  
  image: require("../assets/Tvs/LG/lg-ua8200-55-inch-ul.webp"),
},
{
  id: 233,
  name: "LG UA8200 65-inch",
  price: "79,999",
  
  image: require("../assets/Tvs/LG/lg-ua8200-65-inch-ul.webp"),
},
{
  id: 234,
  name: "Redmi Max 100-inch",
  price: "1,29,999",
  
  image: require("../assets/Tvs/Mi/redmi-max-100-inch-u.webp"),
},
{
  id: 235,
  name: "Mi A Series 2025",
  price: "24,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-a-series-2025.webp"),
},
{
  id: 236,
  name: "Mi F Pro 55-inch",
  price: "36,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-f-pro-55-inch.webp"),
},
{
  id: 237,
  name: "Mi FX Pro Series",
  price: "44,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-fx-pro-series.webp"),
},
{
  id: 238,
  name: "Mi FX Pro 43-inch",
  price: "29,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-fx-series-43.webp"),
},
{
  id: 239,
  name: "Mi G Series 32-inch",
  price: "14,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-g-series-32-i.webp"),
},
{
  id: 240,
  name: "Mi TV EA Pro",
  price: "22,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-mi-tv-ea-pro.webp"),
},
{
  id: 241,
  name: "Redmi TV A50",
  price: "21,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-redmi-tv-a50.webp"),
},
{
  id: 242,
  name: "Mi TV Max 2025",
  price: "1,54,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-tv-max-2025-1.webp"),
},
{
  id: 243,
  name: "Mi X Pro 2025 43-inch",
  price: "33,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-x-pro-2025-43.webp"),
},
{
  id: 244,
  name: "Mi X Pro 2025 65-inch",
  price: "66,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-x-pro-2025-65.webp"),
},
{
  id: 245,
  name: "Mi X Series 2025",
  price: "55,999",
  
  image: require("../assets/Tvs/Mi/xiaomi-x-series-2025.webp"),
},
{
  id: 246,
  name: "Panasonic LZ950 55-inch",
  price: "79,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-lz950-55-i.webp"),
},
{
  id: 247,
  name: "Panasonic MS550 43-inch",
  price: "28,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-ms550-43-i.webp"),
},
{
  id: 248,
  name: "Panasonic MS670 32-inch",
  price: "17,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-ms670-32-i.webp"),
},
{
  id: 249,
  name: "Panasonic MS680 32-inch",
  price: "19,499",
  
  image: require("../assets/Tvs/Panasonic/panasonic-ms680-32-i.webp"),
},
{
  id: 250,
  name: "Panasonic MX660 65-inch",
  price: "89,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-mx660-65-i.webp"),
},
{
  id: 251,
  name: "Panasonic MX700 55-inch",
  price: "64,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-mx700-55-i.webp"),
},
{
  id: 252,
  name: "Panasonic MX750 43-inch",
  price: "39,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-mx750-43-i.webp"),
},
{
  id: 253,
  name: "Panasonic TH-24F201D",
  price: "13,499",
  
  image: require("../assets/Tvs/Panasonic/panasonic-th-24f201d.webp"),
},
{
  id: 254,
  name: "Panasonic TH-32PS670",
  price: "19,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-th-32ps670.webp"),
},
{
  id: 255,
  name: "Panasonic TH-43MX660",
  price: "36,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-th-43mx660.webp"),
},
{
  id: 256,
  name: "Panasonic TH-65PX740",
  price: "94,999",
  
  image: require("../assets/Tvs/Panasonic/panasonic-th-65px740.webp"),
},
{
  id: 257,
  name: "Samsung DU7000 65-inch",
  price: "62,999",
  
  image: require("../assets/Tvs/Samsung/samsung-du7000-65-in.webp"),
},
{
  id: 258,
  name: "Samsung DU7000 65-inch (Alt)",
  price: "63,999",
  
  image: require("../assets/Tvs/Samsung/samsung-du7000-65-in (1).webp"),
},
{
  id: 259,
  name: "Samsung DUE76 43-inch",
  price: "32,999",
  
  image: require("../assets/Tvs/Samsung/samsung-due76-43-inc.webp"),
},
{
  id: 260,
  name: "Samsung H4570 32-inch",
  price: "15,499",
  
  image: require("../assets/Tvs/Samsung/samsung-h4570-32-inc.webp"),
},
{
  id: 261,
  name: "Samsung Neo MS1 110-inch",
  price: "24,99,999",
  
  image: require("../assets/Tvs/Samsung/samsung-neo-ms1-110.webp"),
},
{
  id: 262,
  name: "Samsung QN70F 55-inch",
  price: "1,24,999",
  
  image: require("../assets/Tvs/Samsung/samsung-qn70f-55-inc.webp"),
},
{
  id: 263,
  name: "Samsung QN90F 115-inch",
  price: "29,99,999",
  
  image: require("../assets/Tvs/Samsung/samsung-qn90f-115-in.webp"),
},
{
  id: 264,
  name: "Samsung The Wall Lux",
  price: "59,99,999",
  
  image: require("../assets/Tvs/Samsung/samsung-the-wall-lux.webp"),
},
{
  id: 265,
  name: "Samsung U8100F 43-inch",
  price: "34,999",
  
  image: require("../assets/Tvs/Samsung/samsung-u8100f-43-in.webp"),
},
{
  id: 266,
  name: "Samsung Vision AI QE",
  price: "1,39,999",
  
  image: require("../assets/Tvs/Samsung/samsung-vision-ai-qe.webp"),
},
{
  id: 267,
  name: "Sony Bravia 2 S25 43-inch",
  price: "42,999",
  
  image: require("../assets/Tvs/Sony/sony-bravia-2-s25-43.webp"),
},
{
  id: 268,
  name: "Sony Bravia 3 S30 55-inch",
  price: "69,999",
  
  image: require("../assets/Tvs/Sony/sony-bravia-3-s30-55.webp"),
},
{
  id: 269,
  name: "Sony Bravia 5 XR55A",
  price: "1,09,999",
  
  image: require("../assets/Tvs/Sony/sony-bravia-5-xr55a.webp"),
},
{
  id: 270,
  name: "Sony Bravia 8 II 55-inch",
  price: "1,79,999",
  
  image: require("../assets/Tvs/Sony/sony-bravia-8-ii-55.webp"),
},
{
  id: 271,
  name: "Sony Bravia II S22BM",
  price: "27,999",
  
  image: require("../assets/Tvs/Sony/sony-bravia-ii-s22bm.webp"),
},
{
  id: 272,
  name: "Sony Bravia II S25BM",
  price: "33,999",
  
  image: require("../assets/Tvs/Sony/sony-bravia-ii-s25bm.webp"),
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
        <Text style={styles.headerTitle}>Tv's</Text>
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
