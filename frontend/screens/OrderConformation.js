import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  Dimensions,
} from "react-native";

import { useUser } from "@clerk/clerk-expo";
import { useNavigation } from "@react-navigation/native";
import { useOrders } from "../context/OrderContext";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Asset from "expo-asset";

export default function OrderHistory() {
  const { user } = useUser();
  const navigation = useNavigation();
  const { getOrdersByEmail, updateOrderStatus } = useOrders(); // ensure updateOrderStatus is available
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [assetsLoaded, setAssetsLoaded] = useState(false);

  // useEffect(() => {
  //   const preloadAssets = async () => {
  //     try {
  //       await Asset.loadAsync([require("../assets/39.png")]);
  //       setAssetsLoaded(true);
  //     } catch (error) {
  //       console.error("Error preloading assets:", error);
  //     }
  //   };
  //   preloadAssets();
  // }, []);
  useEffect(() => {
    const fetchUserOrders = async () => {
      try {
        const fetchedOrders = await getOrdersByEmail(); // fetch all orders
        
        // Filter orders to only those that belong to the logged-in user's email
        const filteredOrders = fetchedOrders.filter(
          order => order.customerEmail === user?.emailAddresses[0].emailAddress
        );
  
        setOrders(filteredOrders);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch user orders:", err);
        setError("Failed to load your orders. Please try again.");
      } finally {
        setLoading(false);
      }
    };
  
    fetchUserOrders();
  }, [user]);
  
  

  const handleCancelOrder = (orderId) => {
    Alert.alert(
      "Cancel Order",
      "Are you sure you want to cancel this order?",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes",
          onPress: async () => {
            try {
              await updateOrderStatus(orderId, "Cancelled");
              setOrders((prevOrders) =>
                prevOrders.map((order) =>
                  order._id === orderId ? { ...order, status: "Cancelled" } : order
                )
              );
            } catch (err) {
              Alert.alert("Error", "Failed to cancel the order.");
              console.error(err);
            }
          },
        },
      ]
    );
  };

  const handleBackToHome = () => {
    navigation.navigate("Items");
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#4caf50" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.homeButton} onPress={handleBackToHome}>
          <Text style={styles.buttonTextLight}>Back to Home</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Your Orders</Text>
        {orders.map((order) => (
          <View key={order._id} style={styles.orderCard}>
            <Text style={styles.orderId}>Order #{order._id}</Text>
            {order?.items[0]?.foodImage ? (
              <Image source={{ uri: order.items[0].foodImage }} style={styles.image} />
            ) : assetsLoaded ? (
              <Image source={require("../assets/39.png")} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.placeholderText}>No Image</Text>
              </View>
            )}
            <Text style={styles.detailText}>Items: {order.items.length}</Text>
            <Text style={styles.detailText}>Total: ₹{order.totalAmount.toFixed(2)}</Text>
            <Text style={styles.detailText}>Status: {order.status}</Text>

            <View style={styles.buttonContainer}>
              {order.status !== "Completed" && order.status !== "Cancelled" && (
                <TouchableOpacity
                  style={styles.cancelButton}
                  onPress={() => handleCancelOrder(order._id)}
                >
                  <Text style={styles.buttonTextDark}>Cancel</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const { width } = Dimensions.get("window");
const maxContentWidth = Math.min(width * 0.95, 400);

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flexGrow: 1,
    padding: 16,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 16,
    color: "#333",
  },
  orderCard: {
    backgroundColor: "#f9f9f9",
    borderRadius: 10,
    padding: 16,
    marginBottom: 16,
    width: maxContentWidth,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    marginBottom: 10,
  },
  imagePlaceholder: {
    width: "100%",
    height: 180,
    borderRadius: 8,
    backgroundColor: "#e0e0e0",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },
  placeholderText: {
    color: "#666",
  },
  orderId: {
    fontWeight: "bold",
    fontSize: 16,
    marginBottom: 6,
    color: "#333",
  },
  detailText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
  },
  cancelButton: {
    backgroundColor: "#ff6b6b",
    padding: 10,
    borderRadius: 6,
    width: "50%",
  },
  homeButton: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#4caf50",
    borderRadius: 8,
  },
  buttonTextDark: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  buttonTextLight: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
  errorText: {
    fontSize: 16,
    color: "#f44336",
    textAlign: "center",
    marginBottom: 12,
  },
});
