// FilterScreen.js

import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
} from "react-native";
import styles from "./FilterScreenStyle";
import AllProducts from "../Data/AllProducts";

export default function FilterScreen({ navigation }) {
  // FIXED: using category instead of screen
  const categories = [...new Set(AllProducts.map((item) => item.category))];

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedBrand, setSelectedBrand] = useState(null);

  // BRANDS based on category
  const brands = selectedCategory
    ? [
        ...new Set(
          AllProducts.filter((p) => p.category === selectedCategory).map(
            (p) => p.name.split(" ")[0] // brand = first word
          )
        ),
      ]
    : [];

  // PRODUCTS based on category + brand
  const filteredProducts =
    selectedCategory && selectedBrand
      ? AllProducts.filter(
          (p) =>
            p.category === selectedCategory && p.name.startsWith(selectedBrand)
        )
      : [];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {/* CATEGORY */}
        <Text style={styles.title}>Select Category</Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 15 }}
        >
          {categories.map((cat, i) => (
            <TouchableOpacity
              key={i}
              onPress={() => {
                setSelectedCategory(cat === selectedCategory ? null : cat);
                setSelectedBrand(null);
              }}
              style={[
                styles.button,
                selectedCategory === cat && styles.buttonSelected,
              ]}
            >
              <Text
                style={[
                  styles.buttonText,
                  selectedCategory === cat && styles.buttonTextSelected,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* BRAND */}
        {selectedCategory && (
          <>
            <Text style={styles.title}>Select Brand</Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={{ marginBottom: 15 }}
            >
              {brands.map((brand, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() =>
                    setSelectedBrand(
                      brand === selectedBrand ? null : brand
                    )
                  }
                  style={[
                    styles.button,
                    selectedBrand === brand && styles.buttonSelected,
                  ]}
                >
                  <Text
                    style={[
                      styles.buttonText,
                      selectedBrand === brand && styles.buttonTextSelected,
                    ]}
                  >
                    {brand}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </>
        )}

        {/* PRODUCTS */}
        {selectedBrand && (
          <>
            <Text style={styles.title}>Products</Text>

            <FlatList
              data={filteredProducts}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.productCard}
                  onPress={() =>
                    navigation.navigate("ProductDetails", { product: item })
                  }
                >
                  <Image source={item.image} style={styles.productImage} />
                  <View style={{ marginLeft: 10, flex: 1 }}>
                    <Text style={styles.productName}>{item.name}</Text>
                    <Text style={styles.productPrice}>₹{item.price}</Text>
                  </View>
                </TouchableOpacity>
              )}
              scrollEnabled={false}
            />
          </>
        )}
      </ScrollView>
    </View>
  );
}
