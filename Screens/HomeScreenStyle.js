import { StyleSheet } from "react-native";

export default StyleSheet.create({

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#f5f4f4ff",
    elevation: 4,
    marginTop:"20",
  },

  headerTitle: {
    fontSize: 22,
    fontWeight: "600",
    color: "#000",
  },

  searchContainer: {
    padding: 15,
    backgroundColor: "#f5f4f4ff",
    elevation: 2,
    marginRight:10,
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    padding: 10,
    borderRadius: 30,
    top:10,
  },

  searchInput: {
    marginLeft: 10,
    fontSize: 16,
    flex: 1,
  },

  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  locationText: {
    marginLeft: 6,
    fontSize: 15,
  },

  currentLocationBtn: {
    flexDirection: "row",
    backgroundColor: "#0a7d2c",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginLeft: "auto",
    alignItems: "baseline",
  },

  currentLocationText: {
    color: "#faf6f6ff",
    marginLeft: 4,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginVertical: 16,
    marginHorizontal:18,
  },

  offerCard: {
    marginRight: 10,
    marginTop:0,
    resizeMode:'cover',
  },

  offerBanner: {
    width: 290,
    height: 160,
    borderRadius: 10,
    resizeMode:'stretch',

    
  },
  // Search Container 
searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 15,
    marginBottom: 10,
  },
  searchInput: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  filterButton: {
    marginLeft: 1, // adjust space between input and button
    backgroundColor: "#7c1116ff",
    padding: 12,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  searchResultCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginHorizontal: 15,
    marginTop: 10,
    alignItems: "center",
  },
  searchResultImage: {
    width: 70,
    height: 70,
    borderRadius: 10,
  },
  /* ROUND CATEGORIES */
  roundCategoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 20,
    marginTop:10,
  },

  roundCategoryCard: {
    width: 100,
    alignItems: "center",
    marginBottom: 30,
  },

  roundCategoryImg: {
    width: 90,
    height: 90,
    borderRadius: 35,
    backgroundColor: "#fff",
    resizeMode: "contain",
    elevation: 4,
  },

  roundCategoryText: {
    marginTop: 6,
    fontSize: 13,
    textAlign: "center",
  },
productCard: {
  backgroundColor: "#fff",
  width: "45%",
  padding: 10,
  borderRadius: 15,
  marginTop: 15,
  elevation: 3,
  position: "relative",
},

productImage: {
  width: "100%",
  height: 120,
  resizeMode: "contain",
},

productName: {
  fontSize: 15,
  fontWeight: "bold",
  marginTop: 8,
},

productPrice: {
  color: "green",
  fontSize: 14,
  marginTop: 3,
},

productDiscount: {
  color: "red",
  fontSize: 13,
},

favIcon: {
  position: "absolute",
  top: 10,
  right: 10,
  zIndex: 10,
  
},
featuredContainer: {
  flexDirection: "row",
  flexWrap: "wrap",
  justifyContent: "space-between",
  paddingHorizontal: 15,
  marginTop: 10,
},

featuredCard: {
  width: "48%",
  backgroundColor: "#fff",
  borderRadius: 12,
  padding: 10,
  marginBottom: 15,
  position: "relative",
  shadowColor: "#000",
  shadowOpacity: 0.1,
  shadowRadius: 5,
  elevation: 5,
},

featuredImage: {
  width: "80%",
  height: 120,
  resizeMode: "contain",
  borderRadius: 10,
},

featuredName: {
  fontSize: 14,
  fontWeight: "600",
  marginTop: 5,
  color: "#333",
},

featuredPrice: {
  fontSize: 16,
  fontWeight: "bold",
  color: "#0a7d2c",
  marginTop: 2,
},

favoriteIcon: {
  position: "absolute",
  top: 10,
  right: 10,
  backgroundColor: "#fff",
  padding: 5,
  borderRadius: 20,
  elevation: 4,
},

 

});
