import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f3f5ff",
    paddingHorizontal: 15,
    paddingTop: 35,
  },
  
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#000",
  },
  button: {
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 25,
    marginRight: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    minWidth: 80,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonSelected: {
    backgroundColor: "#d85a5aff",
    borderColor: "#621970ff",
  },
  buttonText: {
    color: "#000",
    fontWeight: "bold",
    textAlign: "center",
  },
  buttonTextSelected: {
    color: "#fff",
  },
  productCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 10,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: "center",
    width: width - 30,
  },
  productImage: {
    width: 60,
    height: 60,
    borderRadius: 0,
    resizeMode:"stretch",
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  productPrice: {
    color: "green",
    marginTop: 3,
  },
});
