import React, { useState, useEffect, useContext } from "react";
import { View, Text, TouchableOpacity, FlatList, StyleSheet, Image, ActivityIndicator } from "react-native";
import axios from "axios";
import { CartContext } from "../context/CartContext";
import Layout from "./Layout";
import { API_ENDPOINTS } from "../config";

// Use the API endpoint from the config file
const API_URL = API_ENDPOINTS.FOOD_ITEMS;

export default function ItemsScreen({ navigation }) {
  const { cartItems, addToCart, updateQuantity, removeFromCart } = useContext(CartContext);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        console.log("Fetching food items...");
        const response = await axios.get(API_URL);
        //console.log("Fetched items:", response.data);
        setItems(response.data);
      } catch (error) {
        console.error("Error fetching food items:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, []);

  return (
    <Layout navigation={navigation}>
      <View style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color="#00BFFF" />
        ) : items.length > 0 ? (
          <FlatList
            data={items}
            keyExtractor={(item) => item._id.toString()}
            renderItem={({ item }) => {
              const cartItem = cartItems.find((cartItem) => cartItem._id === item._id);

              return (
                <View style={styles.productCard}>
                  <Image source={{ uri: item.foodImage }} style={styles.productImage} />
                  <Text style={styles.productName}>{item.foodName}</Text>
                  <Text style={styles.productPrice}>₹{item.price}</Text>

                  {cartItem ? (
                    // If the item is in the cart, show quantity controls
                    <View style={styles.cartControls}>
                      <TouchableOpacity onPress={() => updateQuantity(item._id, "decrement")} style={styles.controlButton}>
                        <Text style={styles.controlButtonText}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.quantityText}>{cartItem.quantity}</Text>
                      <TouchableOpacity onPress={() => updateQuantity(item._id, "increment")} style={styles.controlButton}>
                        <Text style={styles.controlButtonText}>+</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => removeFromCart(item._id)} style={styles.removeButton}>
                        <Text style={styles.removeButtonText}>Remove</Text>
                      </TouchableOpacity>
                    </View>
                  ) : (
                    // If the item is not in the cart, show "Add to Cart" button
                    <TouchableOpacity onPress={() => addToCart(item)} style={styles.addButton}>
                      <Text style={styles.addButtonText}>Add to Cart</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            }}
          />
        ) : (
          <Text>No items available</Text>
        )}
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f9ff", // Light bluish background
    padding: 20,
  },
  productCard: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginBottom: 15,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#e1ecf4",
  },
  productImage: {
    width: 120,
    height: 120,
    borderRadius: 12,
    marginBottom: 12,
  },
  productName: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1e3a8a", // Deep blue
    textAlign: "center",
    marginBottom: 6,
  },
  productPrice: {
    fontSize: 17,
    color: "#475569", // Slate gray
    marginBottom: 12,
  },
  addButton: {
    backgroundColor: "#3b82f6", // Bright blue
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
    marginTop: 8,
  },
  addButtonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "600",
  },
  cartControls: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 14,
  },
  controlButton: {
    backgroundColor: "#10b981", // Emerald
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginHorizontal: 8,
  },
  controlButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  quantityText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#0f172a", // Navy slate
  },
  removeButton: {
    backgroundColor: "#ef4444", // Bright red
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 8,
    marginLeft: 12,
  },
  removeButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "600",
  },
});
