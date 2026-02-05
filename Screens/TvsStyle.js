import { StyleSheet } from "react-native";

export default StyleSheet.create({
  
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 30,
    backgroundColor: "#fff",
    elevation:4,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    marginTop:15,
    marginRight:185,
    color: "#000",
  },

  searchContainer: {
    paddingHorizontal: 15,
    marginTop: 15,
  },

  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#e8e8e8",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },

  productsWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    paddingBottom: 50,
  },

  card: {
    width: 190,
    backgroundColor: "#fff",
    padding: 12,
    margin: 10,
    borderRadius: 12,
    elevation: 3,
  },

   favIcon: {
    position: "absolute",
    right: 10,
    top:10,
    marginright:20,
  },


  productImage: {
    width: 110,
    height: 110,
    alignSelf: "center",
    resizeMode: "contain",
  },

  productName: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 10,
    color: "#000",
  },

  productPrice: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 5,
    color: "#0a7d2c",
  },

  productDiscount: {
    fontSize: 12,
    marginTop: 4,
    color: "red",
  },
});
