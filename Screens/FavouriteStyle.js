import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    top:35,
    backgroundColor: "#f5f5f5",
  },

  noItemsText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
    color: "gray",
  },

  card: {
    backgroundColor: "#fff",
    padding: 12,
    marginBottom: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    width: 110,
    height: 110,
    borderRadius: 10,
    marginRight: 12,
    resizeMode: "contain",
  },

  textBox: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 6,
  },

  price: {
    fontSize: 16,
    color: "#444",
  },

  iconRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  Text: {
    fontSize: 12,
    color: "red",
    fontStyle: "italic",
    fontWeight: "bold",
    marginLeft: 5,
  },
});
