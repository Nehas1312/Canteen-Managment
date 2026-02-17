import React from "react";
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

const orders = [
  { id: "12345", image: require("../assets/21.png"), price: "$25.99", status: "Delivered", deliveredOn: "Oct 1, 2023" },
  { id: "12346", image: require("../assets/22.png"), price: "$15.49", status: "In Progress", expectedDate: "Oct 5, 2023" },
  { id: "12347", image: require("../assets/23.png"), price: "$30.00", status: "Cancelled" },
];

const OrderHistoryScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Order History</Text>

      {/* Filter Buttons */}
      <View style={styles.filterRow}>
        {["All Orders", "Delivered", "In Progress", "Cancelled"].map((filter) => (
          <TouchableOpacity key={filter} style={styles.filterButton}>
            <Text style={styles.filterText}>{filter}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Orders List */}
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.orderCard}>
            <Image source={item.image} style={styles.orderImage} />
            <View style={styles.orderDetails}>
              <Text style={styles.orderTitle}>Order #{item.id}</Text>
              <Text style={styles.price}>{item.price}</Text>
              {item.status === "In Progress" && <Text style={styles.expected}>Expected by {item.expectedDate}</Text>}
              {item.status === "Delivered" && <Text style={styles.delivered}>Delivered on {item.deliveredOn}</Text>}
            </View>
            <MaterialIcons
              name={
                item.status === "Delivered"
                  ? "check-circle"
                  : item.status === "Cancelled"
                  ? "cancel"
                  : "hourglass-empty"
              }
              size={24}
              color={
                item.status === "Delivered" ? "green" : item.status === "Cancelled" ? "red" : "gray"
              }
            />
          </View>
        )}
      />

      {/* Highlighted Reorder Section */}
      <View style={styles.highlightedReorder}>
        <Image source={require("../assets/21.png")} style={styles.largeOrderImage} />
        <View>
          <Text style={styles.boldOrderText}>Order #12345</Text>
          <Text style={styles.delivered}>Delivered on Oct 1, 2023</Text>
        </View>
        <TouchableOpacity style={styles.reorderButtonBlue}>
          <Text style={styles.buttonTextWhite}>Reorder</Text>
        </TouchableOpacity>
      </View>

      {/* Reorder and Receipt Buttons */}
      <View style={styles.bottomButtons}>
        <TouchableOpacity style={styles.reorderButton}>
          <Text style={styles.buttonText}>Reorder</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.receiptButton}>
          <Text style={styles.buttonTextWhite}>Receipt</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5", padding: 20 },
  header: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 15 },
  filterRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 15 },
  filterButton: { backgroundColor: "#ffffff", paddingVertical: 10, paddingHorizontal: 15, borderRadius: 20, elevation: 2 },
  filterText: { fontSize: 14, fontWeight: "500" },
  orderCard: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  orderImage: { width: 60, height: 60, borderRadius: 5, marginRight: 15 },
  orderDetails: { flex: 1 },
  orderTitle: { fontSize: 16, fontWeight: "bold" },
  price: { fontSize: 14, color: "#333", marginVertical: 2 },
  expected: { fontSize: 12, color: "gray" },
  delivered: { fontSize: 12, color: "green" },
  highlightedReorder: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 15,
  },
  largeOrderImage: { width: 70, height: 70, borderRadius: 5, marginRight: 10 },
  boldOrderText: { fontSize: 16, fontWeight: "bold" },
  reorderButtonBlue: {
    backgroundColor: "#00AEEF",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  bottomButtons: { flexDirection: "row", justifyContent: "space-between", padding: 10 },
  reorderButton: { backgroundColor: "#e0e0e0", padding: 12, borderRadius: 10 },
  receiptButton: { backgroundColor: "#00AEEF", padding: 12, borderRadius: 10 },
  buttonText: { fontSize: 14, fontWeight: "500", color: "black" },
  buttonTextWhite: { fontSize: 14, fontWeight: "500", color: "white" },
});

export default OrderHistoryScreen;
