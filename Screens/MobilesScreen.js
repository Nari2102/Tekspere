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
import styles from "./MobilesStyle";
import { FavouriteContext } from "../Contest/FavouriteContest";

export default function MobilesScreen({ navigation }) {
  const [searchText, setSearchText] = useState("");

  const { favourites, toggleFavourite } = useContext(FavouriteContext);

  const isFavourite = (id) => {
    return favourites.some((item) => item.id === id);
  };
  const products = [
    {
      id: 1,
      name: "Google Pixel 9",
      price: "59,999",
        
      image: require("../assets/google-pixel-9.png"),
    },
    {
      id: 2,
      name: "ipad Pro 11",
      price: "89,999",
      
      image: require("../assets/ipad-pro-11.png"),
    },
    {
      id: 3,
      name: "Nothing CMF Phone 2 Pro",
      price: "34,999",
      
      image: require("../assets/nothing-cmf-phone-2-pro.png"),
    },
    {
      id: 4,
      name: "Realme C75 5G",
      price: "19,999",
      
      image: require("../assets/realme-c75-5g.png"),
    },
    {
      id: 5,
      name: "Google Pixel 9 Pro Fold",
      price: "1,39,999",
      
      image: require("../assets/google-pixel-9-pro-fold.png"),
    },
    {
      id: 6,
      name: "Google Pixel 9 Pro XL",
      price: "109,999",
      
      image: require("../assets/google-pixel-9-pro-xl.png"),
    },
    {
      id: 7,
      name: "Google Pixel 9 Pro",
      price: "94,999",
      
      image: require("../assets/google-pixel-9-pro.png"),
    },
    {
      id: 8,
      name: "Google Pixel 9a",
      price: "69,999",
      
      image: require("../assets/google-pixel-9a.png"),
    },
    {
      id: 9,
      name: "Google Pixel 10 Pro Fold",
      price: "1,49,999",
      
      image: require("../assets/google-pixel-10-pro-fold.png"),
    },
    {
      id: 10,
      name: "Google Pixel 10 Pro XL ",
      price: "1,19,999",
      
      image: require("../assets/google-pixel-10-pro-xl.png"),
    },
    {
      id: 11,
      name: "Google Pixel 10 Pro",
      price: "94,999",
      
      image: require("../assets/google-pixel-10-pro.png"),
    },
    {
      id: 12,
      name: "Google Pixel 10",
      price: "79,999",
      
      image: require("../assets/google-pixel-10.png"),
    },
    {
      id: 13,
      name: "ipad-Pro-11",
      price: "1,39,999",
      
      image: require("../assets/ipad-pro-11.png"),
    },
    {
      id: 14,
      name: "ipad-Pro-13",
      price: "109,999",
      
      image: require("../assets/ipad-pro-13.png"),
    },
    {
      id: 15,
      name: "iphone 13 mini",
      price: "42,999",
      
      image: require("../assets/iphone-13-mini.png"),
    },
    {
      id: 16,
      name: "iphone 13 Pro Max",
      price: "1,02,999",
      
      image: require("../assets/iphone-13-pro-max.png"),
    },
      {
      id: 17,
      name: "iphone 13 Pro",
      price: "89,999",
      
      image: require("../assets/iphone-13-pro.png"),
    },
    {
      id: 18,
      name: "iphone 13",
      price: "49,999",
      
      image: require("../assets/iphone-13.png"),
    },
    {
      id: 19,
      name: "iphone 13 mini",
      price: "29,999",
      
      image: require("../assets/iphone-13-mini.png"),
    },
    {
      id: 20,
      name: "iphone 13 Pro Max",
      price: "99,999",
      
      image: require("../assets/iphone-13-pro-max.png"),
    },
    {
      id: 21,
      name: "iphone 13 Pro",
      price: "89,999",
      
      image: require("../assets/iphone-13-pro.png"),
    },
    {
      id: 22,
      name: "iphone 13",
      price: "59,999",
      
      image: require("../assets/iphone-13.png"),
    },
    {
      id: 23,
      name: "iphone 14 Plus",
      price: "74,999",
      
      image: require("../assets/iphone-14-plus.png"),
    },
    {
      id: 24,
      name: "iphone 14 Pro Max",
      price: "1,19,999",
      
      image: require("../assets/iphone-14-pro-max.png"),
    },
    {
      id: 25,
      name: "iphone 14 Pro",
      price: "1,15,999",
      
      image: require("../assets/iphone-14-pro.png"),
    },
    {
      id: 26,
      name: "iphone-14 ",
      price: "49,999",
      
      image: require("../assets/iphone-14.png"),
    },
    {
      id: 27,
      name: "iphone 15 Plus",
      price: "84,999",
      
      image: require("../assets/iphone-15-plus.png"),
    },
    {
      id: 28,
      name: "iphone 14 Pro Max",
      price: "1,09,999",
      
      image: require("../assets/iphone-15-pro-max.png"),
    },
    {
      id: 29,
      name: "iphone 15 Pro",
      price: "99,999",
      
      image: require("../assets/iphone-15-pro.png"),
    },
    {
      id: 30,
      name: "iphone 15",
      price: "59,999",
      
      image: require("../assets/iphone-15.png"),
    },
    {
      id: 31,
      name: "iphone 16 Plus",
      price: "72,999",
      
      image: require("../assets/iphone-16-plus.png"),
    },
    {
      id: 32,
      name: "iphone 16 Pro Max",
      price: "1,22,999",
      
      image: require("../assets/iphone-16-pro-max.png"),
    },
  
  {
    id: 33,
    name: "iPhone 16",
    price: "69,999",
    
    image: require("../assets/iphone-16.png"),
  },
  {
    id: 34,
    name: "iPhone 17 Pro Max",
    price: "1,39,999",
    
    image: require("../assets/iphone-17-pro-max.png"),
  },
  {
    id: 35,
    name: "iPhone 17 Pro",
    price: "1,29,999",
    
    image: require("../assets/iphone-17-pro.png"),
  },
  {
    id: 36,
    name: "iPhone 17",
    price: "99,999",
    
    image: require("../assets/iphone-17.png"),
  },
  {
    id: 37,
    name: "iPhone Air",
    price: "54,999",
    
    image: require("../assets/iphone-air.png"),
  },
  {
    id: 38,
    name: "Nothing CMF Phone 1",
    price: "16,999",
    
    image: require("../assets/nothing-cmf-phone-1.png"),
  },
  {
    id: 39,
    name: "Nothing CMF Phone 2 Pro",
    price: "29,999",
    
    image: require("../assets/nothing-cmf-phone-2-pro.png"),
  },
  {
    id: 40,
    name: "Nothing Phone 1",
    price: "22,999",
    
    image: require("../assets/nothing-phone-1.png"),
  },
  {
    id: 41,
    name: "Nothing Phone 2A Plus",
    price: "28,499",
    
    image: require("../assets/nothing-phone-2a-plus.png"),
  },
  {
    id: 42,
    name: "Nothing Phone 2A",
    price: "23,999",
    
    image: require("../assets/nothing-phone-2a.png"),
  },
  {
    id: 43,
    name: "Nothing Phone 3A Lite",
    price: "18,499",
    
    image: require("../assets/nothing-phone-3a-lite.png"),
  },
  {
    id: 44,
    name: "Nothing Phone 3A Pro",
    price: "34,999",
    
    image: require("../assets/nothing-phone-3a-pro.png"),
  },
  {
    id: 45,
    name: "Nothing Phone 3A",
    price: "27,999",
    
    image: require("../assets/nothing-phone-3a.png"),
  },
  {
    id: 46,
    name: "Nothing Phone 2",
    price: "32,999",
    
    image: require("../assets/nothing-phone2.png"),
  },
  {
    id: 47,
    name: "Nothing Phone 3",
    price: "39,999",
    
    image: require("../assets/nothing-phone3.png"),
  },
  {
    id: 48,
    name: "OnePlus 10 Pro",
    price: "52,999",
    
    image: require("../assets/oneplus-10-pro.png"),
  },
  {
    id: 49,
    name: "OnePlus 11",
    price: "49,999",
    
    image: require("../assets/oneplus-11.png"),
  },
  {
    id: 50,
    name: "OnePlus 12",
    price: "64,999",
    
    image: require("../assets/oneplus-12.png"),
  },
  
{
  id: 51,
  name: "OnePlus 13",
  price: "59,999",
  
  image: require("../assets/oneplus-13.png"),
},
{
  id: 52,
  name: "OnePlus 13R",
  price: "44,999",
  
  image: require("../assets/oneplus-13r.png"),
},
{
  id: 53,
  name: "OnePlus 13S",
  price: "49,999",
  
  image: require("../assets/oneplus-13s.png"),
},
{
  id: 54,
  name: "OnePlus 13T",
  price: "54,999",
  
  image: require("../assets/oneplus-13t.png"),
},
{
  id: 55,
  name: "OnePlus 15",
  price: "69,999",
  
  image: require("../assets/oneplus-15.png"),
},
{
  id: 56,
  name: "OnePlus Ace 6",
  price: "39,999",
  
  image: require("../assets/oneplus-ace6.png"),
},
{
  id: 57,
  name: "OnePlus Nord CE 5",
  price: "22,999",
  
  image: require("../assets/oneplus-nord-ce5.png"),
},
{
  id: 58,
  name: "OnePlus Nord 5",
  price: "27,999",
  
  image: require("../assets/oneplus-nord5.png"),
},


{
  id: 59,
  name: "Realme 14 Pro Plus",
  price: "27,999",
  
  image: require("../assets/realme-14pro-plus.png"),
},
{
  id: 60,
  name: "Realme 15 Pro",
  price: "24,999",
  
  image: require("../assets/realme-15-pro.png"),
},
{
  id: 61,
  name: "Realme 15",
  price: "19,999",
  
  image: require("../assets/realme-15.png"),
},
{
  id: 62,
  name: "Realme 15T 5G",
  price: "18,499",
  
  image: require("../assets/realme-15t-5g.png"),
},
{
  id: 63,
  name: "Realme C75 5G",
  price: "13,999",
  
  image: require("../assets/realme-c75-5g.png"),
},
{
  id: 64,
  name: "Realme C75",
  price: "12,999",
  
  image: require("../assets/realme-c75.png"),
},
{
  id: 65,
  name: "Realme C85",
  price: "10,499",
  
  image: require("../assets/realme-c85.png"),
},
{
  id: 66,
  name: "Realme GT 7",
  price: "42,999",
  
  image: require("../assets/realme-gt-7.png"),
},
{
  id: 67,
  name: "Realme GT 7 Pro",
  price: "54,999",
  
  image: require("../assets/realme-gt7-pro.png"),
},
{
  id: 68,
  name: "Realme GT 8 Pro",
  price: "62,999",
  
  image: require("../assets/realme-gt8-pro.png"),
},
{
  id: 69,
  name: "Realme P4 Pro",
  price: "22,999",
  
  image: require("../assets/realme-p4-pro.png"),
},


{
  id: 70,
  name: "Samsung A56",
  price: "28,999",
  
  image: require("../assets/samsung-A56.png"),
},
{
  id: 71,
  name: "Samsung S22 Ultra",
  price: "84,999",
  
  image: require("../assets/samsung-S22-ultra.png"),
},
{
  id: 72,
  name: "Samsung S23 Ultra",
  price: "99,999",
  
  image: require("../assets/samsung-S23-ultra.png"),
},
{
  id: 73,
  name: "Samsung S24 FE",
  price: "49,999",
  
  image: require("../assets/samsung-S24-FE.png"),
},
{
  id: 74,
  name: "Samsung S24 Ultra",
  price: "1,24,999",
  
  image: require("../assets/samsung-S24-ultra.png"),
},

{
  id: 75,
  name: "Samsung S24",
  price: "79,999",
  
  image: require("../assets/samsung-S24.png"),
},
{
  id: 76,
  name: "Samsung S25 FE",
  price: "54,999",
  
  image: require("../assets/samsung-S25-FE.png"),
},
{
  id: 77,
  name: "Samsung Tab A9",
  price: "18,999",
  
  image: require("../assets/samsung-Tab-A9.png"),
},
{
  id: 78,
  name: "Samsung Z Flip 5",
  price: "99,999",
  
  image: require("../assets/samsung-Z-flip5.png"),
},
{
  id: 79,
  name: "Samsung Z Flip 6",
  price: "1,04,999",
  
  image: require("../assets/samsung-Z-flip6.png"),
},
{
  id: 80,
  name: "Samsung Z Flip 7",
  price: "1,19,999",
  
  image: require("../assets/samsung-Z-flip7.png"),
},
{
  id: 81,
  name: "Samsung Z Fold 5",
  price: "1,49,999",
  
  image: require("../assets/samsung-Z-fold5.png"),
},
{
  id: 82,
  name: "Samsung Z Fold 7",
  price: "1,89,999",
  
  image: require("../assets/samsung-Z-fold7.pnng.jpg"),
},
{
  id: 83,
  name: "Samsung A17",
  price: "21,999",
  
  image: require("../assets/samsungA17.png"),
},
{
  id: 84,
  name: "Samsung S25 Ultra",
  price: "1,24,999",
  
  image: require("../assets/samsungS25-ultra.png"),
},
{
  id: 85,
  name: "Samsung S25",
  price: "89,999",
  
  image: require("../assets/samsungS25.png"),
},



{
  id: 86,
  name: "Vivo iQOO 13",
  price: "39,999",
  
  image: require("../assets/vivo-iqoo-13.png"),
},
{
  id: 87,
  name: "Vivo iQOO 15",
  price: "44,999",
  
  image: require("../assets/vivo-iqoo-15.png"),
},
{
  id: 88,
  name: "Vivo iQOO Neo 10",
  price: "32,999",
  
  image: require("../assets/vivo-iqoo-neo-10.png"),
},
{
  id: 89,
  name: "Vivo iQOO Z10",
  price: "24,999",
  
  image: require("../assets/vivo-iqoo-z10.png"),
},
{
  id: 90,
  name: "Vivo T4x 5G",
  price: "16,999",
  
  image: require("../assets/vivo-t4x-5g.png"),
},
{
  id: 91,
  name: "Vivo V50",
  price: "29,999",
  
  image: require("../assets/vivo-v50.png"),
},
{
  id: 92,
  name: "Vivo V60 Lite",
  price: "22,999",
  
  image: require("../assets/vivo-v60-lite.png"),
},
{
  id: 93,
  name: "Vivo V60",
  price: "33,999",
  
  image: require("../assets/vivo-v60.png"),
},
{
  id: 94,
  name: "Vivo X200 FE",
  price: "45,999",
  
  image: require("../assets/vivo-x200-fe.png"),
},
{
  id: 95,
  name: "Vivo X200 Pro",
  price: "69,999",
  
  image: require("../assets/vivo-x200-pro.png"),
},
{
  id: 96,
  name: "Vivo X200 Ultra",
  price: "89,999",
  
  image: require("../assets/vivo-x200-ultra.png"),
},
{
  id: 97,
  name: "Vivo X300 Pro",
  price: "99,999",
  
  image: require("../assets/vivo-x300-pro.png"),
},

{
  id: 98,
  name: "Xiaomi 15 Ultra",
  price: "89,999",
  
  image: require("../assets/xiaomi-15-ultra.png"),
},
{
  id: 99,
  name: "Xiaomi 15T Pro",
  price: "54,999",
  
  image: require("../assets/xiaomi-15t-pro.png"),
},
{
  id: 100,
  name: "Xiaomi 17 Pro Max",
  price: "69,999",
  
  image: require("../assets/xiaomi-17-pro-max.png"),
},
{
  id: 101,
  name: "Xiaomi Poco F7",
  price: "27,999",
  
  image: require("../assets/xiaomi-poco-f7.png"),
},
{
  id: 102,
  name: "Xiaomi Poco X7 Pro",
  price: "31,999",
  
  image: require("../assets/xiaomi-poco-x7-pro.png"),
},



{
  id: 103,
  name: "Xiaomi Redmi 15 5G",
  price: "18,999",
  
  image: require("../assets/xiaomi-redmi-15-5g.png"),
},
{
  id: 104,
  name: "Xiaomi Redmi 15C 4G",
  price: "12,499",
  
  image: require("../assets/xiaomi-redmi-15c-4g.png"),
},
{
  id: 105,
  name: "Xiaomi Redmi 90",
  price: "16,999",
  
  image: require("../assets/xiaomi-redmi-90.png"),
},
{
  id: 106,
  name: "Xiaomi Redmi K90 Pro Max",
  price: "47,999",
  
  image: require("../assets/xiaomi-redmi-k90-pro-max.png"),
},
{
  id: 107,
  name: "Xiaomi Redmi Note 13 Pro 5G",
  price: "21,999",
  
  image: require("../assets/xiaomi-redmi-note-13-pro-5g.png"),
},
{
  id: 108,
  name: "Xiaomi Redmi Note 14 4G",
  price: "14,999",
  
  image: require("../assets/xiaomi-redmi-note-14-4g.png"),
},
{
  id: 109,
  name: "Xiaomi Redmi Note 14 Pro 5G",
  price: "24,999",
  
  image: require("../assets/xiaomi-redmi-note-14-pro-5g.png"),
},
{
  id: 110,
  name: "Xiaomi Redmi Note 14 Pro Plus 5G",
  price: "29,999",
  
  image: require("../assets/xiaomi-redmi-note-14-pro-plus-5g.png"),
},
{
  id: 111,
  name: "Xiaomi Redmi Turbo 4 Pro",
  price: "34,999",
  
  image: require("../assets/xiaomi-redmi-turbo-4-pro.png"),
},



{
  id: 112,
  name: "Vivo Y19s",
  price: "14,999",
  
  image: require("../assets/vivo-y19s.png"),
},
{
  id: 113,
  name: "Vivo X300",
  price: "79,999",
  
  image: require("../assets/vivo-x300.png"),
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
        <Text style={styles.headerTitle}>Mobile's</Text>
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
