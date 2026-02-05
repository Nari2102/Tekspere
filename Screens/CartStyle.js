import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    bottom:15,
    backgroundColor: "#f5f5f5",
  },

  HeadderText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
    textAlign: "center",
  },

  emptyText: {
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

  infoBox: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  price: {
    color: "green",
    marginTop: 6,
    fontSize: 16,
  },

  qtyRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    left:150,
  },

  qtyBtn: {
    width: 32,
    height: 32,
    top:20,
    borderWidth: 1,
    borderColor: "#888",
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
  },

  qtyText: {
    fontSize: 18,
    fontWeight: "bold",
  },

  qtyNumber: {
    marginHorizontal: 12,
    top:20,
    fontSize: 16,
    fontWeight: "600",
  },

  totalText: {
    top: 30,
    fontSize: 16,
    left:140,
    fontWeight: "bold",
    color: "#43aa43ff",
  },

  removeRow: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
  },

  removeText: {
    marginLeft: 5,
    color: "red",
    fontSize: 16,
  },

  bottomBar: {
    padding: 15,
    borderTopWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "white",
  },

  totalAmountText: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 10,
  },

  paymentBtn: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  paymentText: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
