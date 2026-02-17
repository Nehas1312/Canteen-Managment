import React, { useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
} from "react-native";
import Layout from "./Layout";
import { Ionicons } from "@expo/vector-icons";
import { CartContext } from "../context/CartContext";
import { useOrders } from "../context/OrderContext";
import { useAuth } from "@clerk/clerk-expo";

export default function Payment({ navigation }) {
  const { cartItems, getTotalCost, clearCart } = useContext(CartContext);
  const { createOrder } = useOrders();
  const { user } = useAuth();
  const totalCost = getTotalCost();

  const handlePayment = () => {
    if (cartItems.length === 0) {
      Alert.alert("Error", "Your cart is empty. Please add items before proceeding to payment.");
      return;
    }

    Alert.alert(
      "Confirm Payment",
      `You are about to pay ₹${totalCost} via UPI. Do you want to proceed?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Confirm",
          onPress: async () => {
            try {
              // Validate cart items
              if (!cartItems || cartItems.length === 0) {
                Alert.alert("Error", "Your cart is empty. Please add items before proceeding to payment.");
                return;
              }

              // Show loading message
              Alert.alert("Processing", "Processing your payment. Please wait...");

              // Create order object with proper validation
              const orderData = {
                customerName: user?.fullName || "Guest User",
                customerEmail: user?.primaryEmailAddress?.emailAddress || "",
                customerPhone: "",
                items: cartItems.map(item => ({
                  foodItem: item._id,
                  foodName: item.foodName || "Unknown Item",  // Ensure required fields have default values
                  price: Number(item.price) || 0,
                  quantity: Number(item.quantity) || 1,
                  foodImage: item.foodImage || ""
                })),
                totalAmount: Number(totalCost) || 0,
                status: "Pending",
                paymentMethod: "UPI",
                notes: ""
              };

              console.log('Attempting to create order with data:', JSON.stringify(orderData));

              // Save order to database
              try {
                const createdOrder = await createOrder(orderData);
                console.log('Order created successfully:', createdOrder);

                // Clear cart after successful order creation
                clearCart();

                Alert.alert(
                  "Payment Successful!",
                  "Your order has been placed successfully.",
                  [{ text: "OK", onPress: () => navigation.navigate("OrderConformation") }]
                );
              } catch (orderError) {
                console.error("Error in createOrder function:", orderError);

                // Try a direct fetch as a last resort
                try {
                  console.log('Trying direct fetch as last resort...');
                  const response = await fetch('http://192.168.26.234:5000/api/orders', {
                    method: 'POST',
                    headers: {
                      'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(orderData),
                  });

                  if (!response.ok) {
                    throw new Error(`Server responded with status: ${response.status}`);
                  }

                  const data = await response.json();
                  console.log('Order created successfully with direct fetch:', data);

                  // Clear cart after successful order creation
                  clearCart();

                  Alert.alert(
                    "Payment Successful!",
                    "Your order has been placed successfully.",
                    [{ text: "OK", onPress: () => navigation.navigate("OrderConformation") }]
                  );
                } catch (fetchError) {
                  console.error("Direct fetch also failed:", fetchError);
                  throw orderError; // Throw the original error
                }
              }
            } catch (error) {
              console.error("Error creating order:", error);
              console.error("Error details:", error.response?.data || error.message);

              // Show more detailed error message
              const errorMessage = error.response?.data?.error ||
                                  error.message ||
                                  "There was a problem processing your order. Please try again.";

              Alert.alert("Error", errorMessage);
            }
          },
        },
      ]
    );
  };

  return (
    <Layout navigation={navigation}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>

        {/* Header */}
        <Text style={styles.header}>UPI Payment</Text>

        {/* Total Cost Display */}
        <View style={styles.totalCostContainer}>
          <Text style={styles.totalCostLabel}>Total Amount</Text>
          <Text style={styles.totalCostText}>₹{totalCost}</Text>
        </View>

        {/* QR Code */}
        <View style={styles.qrContainer}>
          <Text style={styles.qrText}>Scan & Pay</Text>
          <Image
            source={require("../assets/payment.png")} // Ensure you have this image in your assets folder
            style={styles.qrCode}
          />
        </View>

        {/* Pay Now Button */}
        <TouchableOpacity style={styles.payButton} onPress={handlePayment}>
          <Text style={styles.payButtonText}>Proceed to Pay</Text>
        </TouchableOpacity>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#000",
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  totalCostContainer: {
    backgroundColor: "#1A1A1A",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
    width: "100%",
    height: 100,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  totalCostLabel: {
    fontSize: 18,
    color: "#AAA",
    marginBottom: 5,
  },
  totalCostText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFF",
  },
  qrContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  qrText: {
    fontSize: 18,
    color: "#FFF",
    marginBottom: 10,
  },
  qrCode: {
    width: 200,
    height: 200,
    borderRadius: 10,
  },
  payButton: {
    backgroundColor: "#FFF",
    paddingVertical: 16,
    width: "100%",
    borderRadius: 12,
    alignItems: "center",
  },
  payButtonText: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#000",
  },
});
