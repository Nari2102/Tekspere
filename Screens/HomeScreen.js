import React, { useState }  from "react";
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import styles from "./HomeScreenStyle";
import AllProducts from "../Data/AllProducts"; 
import { FavouriteContext } from "../Contest/FavouriteContest";
import { useContext } from "react";
/* ⭐ FEATURED PRODUCTS DATA */
const Products = [
  {
    id: 401,
    name: "iPhone 16",
    price: "79,999",
    
    image: require("../assets/iphone-16.png"),
    screen: "Mobiles",
  },
  {
    id: 402,
    name: "Samsung S24 Ultra",
    price: "1,19,999",
    
    image: require("../assets/samsung-S24-ultra.png"),
    screen: "Mobiles",
  },
  {
    id: 403,
    name: "Sony Bravia 55”",
    price: "64,999",
    
    image: require("../assets/Tvs/Sony/sony-bravia-8-ii-55.webp"),
    screen: "TVs",
  },{
    id: 404,
    name: "Dell Inspiron 15",
    price: "54,999",
    
    image: require("../assets/Laptops/Dell/Dell-G15.avif"),
    screen: "Laptops",
  },
   {
    id: 405,
    name: "Apple MacBook Air",
    price: "89,999",

    image: require("../assets/Laptops/Apple/apple-macbook-air-2025.avif"),
    screen: "Laptops",
  },
  {
    id: 406,
    name: "Samsung 530L",
    price: "1,19,999",
    
    image: require("../assets/Refrigerators/Samsung/Samsung 530L.png"),
    screen: "Refrigerators",
  },
  {
    id: 407,
    name: "Sony mdr 650 Bt",
    price: "24,999",

    image: require("../assets/Headphones/Sony/sony-mdr-xb650bt.webp"),
    screen: "Headphones",
  },
  {
    id: 408,
    name: "Canon Mark 7",
    price: "2,14,999",
    
    image: require("../assets/Camers/Canon/canon-eos-7.webp"),
    screen: "Cameras",
  },
  {
    id: 409,
    name: "Canon 1500D",
    price: "84,999",
    
    image: require("../assets/Camers/Canon/M50-canon.webp"),
    screen: "Cameras",
  },
  {
  id: 410,
  name: "Sony WH 1000XM5",
  price: "29,999",
  
  image: require("../assets/Headphones/Sony/sony-WH-1000XM5.avif"),
  screen: "Headphones",
},

  
  
];

export default function HomeScreen({ navigation }) {
  const {favourites, toggleFavourite} = useContext(FavouriteContext);



  const isFavourite = (id) => {
    return favourites.some((fav) => fav.id === id);
  };



  // 🔍 Search States
  const [search, setSearch] = useState("");
  const [filtered, setFiltered] = useState([]);

  const handleSearch = (text) => {
    setSearch(text);

    if (text.trim() === "") {
      setFiltered([]);
      return;
    }

    const results = AllProducts.filter((item) =>
      item?.name?.toLowerCase()?.includes(text.toLowerCase())
    );

    setFiltered(results);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Home</Text>

        <TouchableOpacity onPress={() => navigation.navigate("Notifications")}>
          <Ionicons name="notifications-outline" size={26} color="#000" />
          
        </TouchableOpacity>
      </View>

      {/* SEARCH BAR */}
      <TextInput
        placeholder="Search Mobiles, TVs, Laptops, Cameras..."
        value={search}
        onChangeText={handleSearch}
        style={{
          backgroundColor: "#fff",
          padding: 12,
          borderRadius: 10,
          marginTop: 0,
          marginRight:60,
          marginHorizontal: 15,
          borderWidth: 1,
          borderColor: "#ccc",
        }}

      />
      
       <TouchableOpacity
    onPress={() => navigation.navigate("Filter")}
    style={{
      marginLeft: 370,
      backgroundColor: "#8bd6e9ff",
      padding: 12,
      borderRadius: 20,
      bottom:42,
      justifyContent: "center",
      
      alignItems: "center",
    }}
  >
    <Ionicons name="options-outline" size={16} color="#fff" />
  </TouchableOpacity>
      {/* SEARCH RESULTS */}
      {filtered.length > 0 && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item?.id?.toString()}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() =>
                navigation.navigate("ProductDetails", { product: item })
              }
              style={{
                flexDirection: "row",
                backgroundColor: "#fff",
                padding: 10,
                borderRadius: 10,
                marginHorizontal: 15,
                marginTop: 10,
                alignItems: "center",
              }}
            >
              <Image
                source={item.image}
                style={{ width: 70, height: 70, borderRadius: 10, resizeMode:"center", }}
              />

              <View style={{ marginLeft: 15 }}>
                <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                  {item.name}
                </Text>
                <Text style={{ color: "green", marginTop: 3 }}>
                  ₹{item.price}
                </Text>
                <Text style={{ color: "red" }}>{item.discount} OFF</Text>
              </View>
            </TouchableOpacity>
          )}
        />
      )}

      <ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
        {/* CATEGORIES */}
        <Text
            style={{
              fontSize: 22,
              fontWeight: "bold",
              marginLeft: 15,
              marginBottom: 10,
              color: "#000",
            }}
          >
            Categories
          </Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ paddingLeft: 15 }}
        >
          <TouchableOpacity onPress={() => navigation.navigate("Mobiles")}>
            <View style={styles.roundCategoryCard}>
              <Image
                source={require("../assets/B1.png")}
                style={styles.roundCategoryImg}
              />
              <Text style={styles.roundCategoryText}>Mobile's</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Laptops")}>
            <View style={styles.roundCategoryCard}>
              <Image
                source={require("../assets/B2.png")}
                style={styles.roundCategoryImg}
              />
              <Text style={styles.roundCategoryText}>Laptop's</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("TVs")}>
            <View style={styles.roundCategoryCard}>
              <Image
                source={require("../assets/B3.png")}
                style={styles.roundCategoryImg}
              />
              <Text style={styles.roundCategoryText}>TV's</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Headphones")}>
            <View style={styles.roundCategoryCard}>
              <Image
                source={require("../assets/B4.png")}
                style={styles.roundCategoryImg}
              />
              <Text style={styles.roundCategoryText}>Headphone's</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Cameras")}>
            <View style={styles.roundCategoryCard}>
              <Image
                source={require("../assets/B5.png")}
                style={styles.roundCategoryImg}
              />
              <Text style={styles.roundCategoryText}>Camera's</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Refrigerators")}
          >
            <View style={styles.roundCategoryCard}>
              <Image
                source={require("../assets/B6.png")}
                style={styles.roundCategoryImg}
              />
              <Text style={styles.roundCategoryText}>Refrigerator's</Text>
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* TODAY’S OFFERS */}
        <Text style={styles.sectionTitle}>Today's Offers</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ paddingLeft: 15 }}
        >
          <TouchableOpacity onPress={() => navigation.navigate("Mobiles")}>
            <View style={styles.offerCard}>
              <Image
                source={require("../assets/banner1.png")}
                style={styles.offerBanner}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Laptops")}>
            <View style={styles.offerCard}>
              <Image
                source={require("../assets/banner2.png")}
                style={styles.offerBanner}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("TVs")}>
            <View style={styles.offerCard}>
              <Image
                source={require("../assets/banner3.png")}
                style={styles.offerBanner}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Headphones")}>
            <View style={styles.offerCard}>
              <Image
                source={require("../assets/banner4.png")}
                style={styles.offerBanner}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Cameras")}>
            <View style={styles.offerCard}>
              <Image
                source={require("../assets/banner5.png")}
                style={styles.offerBanner}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate("Refrigerators")}
          >
            <View style={styles.offerCard}>
              <Image
                source={require("../assets/banner6.png")}
                style={styles.offerBanner}
              />
            </View>
          </TouchableOpacity>
        </ScrollView>

        {/* ⭐ FEATURED PRODUCTS SECTION */}
        <Text style={styles.sectionTitle}>Featured Products</Text>

        <View style={styles.featuredContainer}>
          {Products.map((item) => {
            const isFav = favourites.some((fav) => fav.id === item.id);
return (

  <TouchableOpacity
    key={item.id}
    style={styles.featuredCard}
    onPress={() =>
      navigation.navigate("ProductDetails", { product: item })
    }
  >
    {/* PRODUCT IMAGE */}
    <Image source={item.image} style={styles.featuredImage} />

    {/* DISCOUNT TAG */}
    <View style={styles.offerTag}>
      <Text style={styles.offerText}>
        {item.discount ? `${item.discount} OFF` : "Special Deal"}
      </Text>
    </View>

   {/* ❤️ HEART ICON */}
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

    {/* PRODUCT NAME */}
    <Text style={styles.featuredName}>{item.name}</Text>
    
    {/* PRICE */}
    <Text style={styles.featuredPrice}>₹{item.price}</Text>
  </TouchableOpacity>
);

          })}
        </View>
      </ScrollView>
    </View>
  );
}
