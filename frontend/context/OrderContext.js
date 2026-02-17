import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { useAuth, useUser } from "@clerk/clerk-expo"; // ✅ Added useUser
import { API_ENDPOINTS } from "../config";

const API_URL = API_ENDPOINTS.ORDERS;
const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { userId } = useAuth(); // ✅ Get userId from Clerk
  const { user } = useUser(); // ✅ Get user details from Clerk

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setOrders(response.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setError("Failed to load orders. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  const createOrder = async (orderData) => {
    try {
      if (!orderData.items || orderData.items.length === 0) {
        throw new Error("Order must contain at least one item");
      }

      // ✅ Use Clerk user details if available, fallback to defaults
      orderData.customerName = user?.fullName || orderData.customerName || "Guest User";
      orderData.customerEmail = user?.emailAddresses[0]?.emailAddress || orderData.customerEmail || "guest@example.com";
      orderData.customerId = userId || "guest";

      orderData.items = orderData.items.map((item) => ({
        foodItem: item.foodItem,
        foodName: item.foodName || "Unknown Item",
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1,
        foodImage: item.foodImage || "",
      }));

      const response = await axios.post(API_URL, orderData, {
        headers: { "Content-Type": "application/json" },
        timeout: 15000,
      });

      setOrders([response.data, ...orders]);
      return response.data;
    } catch (error) {
      console.error("Error creating order:", error);
      throw error;
    }
  };

  const getOrdersByEmail = async (email) => {
    try {
      // ✅ Use Clerk user's email if no email is provided
      const targetEmail = email || user?.emailAddresses[0]?.emailAddress;
      if (!targetEmail) {
        throw new Error("No email provided and no user email available");
      }
      const response = await axios.get(`${API_URL}?email=${encodeURIComponent(targetEmail)}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching orders by email:", error);
      throw error;
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      const response = await axios.patch(
        `${API_URL}/${orderId}/status`,
        { status },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      setOrders(orders.map((order) => (order._id === orderId ? response.data : order)));

      return response.data;
    } catch (error) {
      console.error("Error updating order status:", error);
      throw error;
    }
  };

  const deleteOrder = async (orderId) => {
    try {
      await axios.delete(`${API_URL}/${orderId}`);
      setOrders(orders.filter((order) => order._id !== orderId));
      return true;
    } catch (error) {
      console.error("Error deleting order:", error);
      throw error;
    }
  };

  useEffect(() => {
    // ✅ Add userId and user to dependency array to refetch orders if user changes
    fetchOrders();
  }, [userId]);

  return (
    <OrderContext.Provider
      value={{
        orders,
        loading,
        error,
        fetchOrders,
        createOrder,
        updateOrderStatus,
        deleteOrder,
        getOrdersByEmail,
        user, // ✅ Expose user details to context consumers
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) {
    throw new Error("useOrders must be used within an OrderProvider");
  }
  return context;
};