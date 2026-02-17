import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  SafeAreaView,
} from "react-native";
import Layout from "./Layout";
import { AntDesign } from "@expo/vector-icons";
import { CartContext } from "../context/CartContext";

export default function ShoppingCart({ navigation }) {
  const { cartItems, updateQuantity, removeFromCart } = useContext(CartContext);
  const deliveryFee = 0.0;

  // Calculate total price
  const calculateTotal = () => {
    return cartItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    ) + deliveryFee;
  };

  const renderItem = ({ item }) => (
    <View style={styles.cartItem}>
      {/* Item Details (Name & Price) */}
      <View style={styles.itemDetails}>
        <Text style={styles.itemName}>{item.foodName}</Text>
        <Text style={styles.itemPrice}>₹{item.price.toFixed(2)}</Text>
      </View>


      {/* Quantity Controls */}
      <View style={styles.quantityContainer}>
        <TouchableOpacity onPress={() => updateQuantity(item._id, "decrement")}>
          <AntDesign name="minus" size={18} color="#666" />
        </TouchableOpacity>
        <Text style={styles.quantityText}>{item.quantity}</Text>
        <TouchableOpacity onPress={() => updateQuantity(item._id, "increment")}>
          <AntDesign name="plus" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {/* Remove Item */}
      <TouchableOpacity onPress={() => removeFromCart(item._id)}>
        <AntDesign name="delete" size={18} color="red" />
      </TouchableOpacity>
    </View>
  );

  console.log("Cart items:", cartItems);
  cartItems.forEach((item) =>
    console.log(`Item: ${item.foodName}, Price: ₹${item.price}, Qty: ${item.quantity}`)
  );

  return (
    <Layout navigation={navigation}>
      <SafeAreaView style={styles.container}>
        {cartItems.length > 0 ? (
          <>
            <FlatList
              data={cartItems}
              keyExtractor={(item) => item._id.toString()}
              renderItem={renderItem}
            />

            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>
                Total: ₹{calculateTotal().toFixed(2)}
              </Text>

              <TouchableOpacity
                style={styles.checkoutButton}
                onPress={() => navigation.navigate("payment")}
              >
                <Text style={styles.checkoutText}>Proceed to Checkout</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : (
          <Text style={styles.emptyCartText}>Your cart is empty!</Text>
        )}
      </SafeAreaView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA", padding: 16 },
  cartItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#FFF",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  itemDetails: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "bold" },
  itemPrice: { fontSize: 16, color: "#333" },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEE",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  quantityText: { marginHorizontal: 10, fontSize: 16, fontWeight: "bold" },
  summary: {
    backgroundColor: "#FFF",
    padding: 16,
    marginTop: 20,
    borderRadius: 8,
    alignItems: "center",
  },
  summaryTitle: { fontSize: 18, fontWeight: "bold" },
  checkoutButton: {
    backgroundColor: "#28a745",
    padding: 12,
    borderRadius: 8,
    marginTop: 10,
    width: "100%",
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  emptyCartText: { textAlign: "center", fontSize: 18, marginTop: 50 },
});
