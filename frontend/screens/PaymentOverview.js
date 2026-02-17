import React from "react";
import { Ionicons } from "@expo/vector-icons";
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

export default function PaymentOverview() {
  const transactions = [
    {
      id: "1",
      title: "Order #12345",
      status: "Completed",
      date: "2023-10-01",
      amount: "$100.00",
      image: require("../assets/74.png"), // Replace with your asset
    },
    {
      id: "2",
      title: "Order #12346",
      status: "Pending",
      date: "2023-10-02",
      amount: "$200.00",
      image: require("../assets/75.png"), // Replace with your asset
    },
    {
      id: "3",
      title: "Order #12347",
      status: "Failed",
      date: "2023-10-03",
      amount: "$150.00",
      image: require("../assets/76.png"), // Replace with your asset
    },
  ];

  const filters = [
    {
      id: "1",
      title: "Date Range",
      description: "Select Date",
      image: require("../assets/77.png"), // Replace with your asset
    },
    {
      id: "2",
      title: "Status",
      description: "Select Status",
      image: require("../assets/78.png"), // Replace with your asset
    },
    {
      id: "3",
      title: "Payment Method",
      description: "Select Method",
      image: require("../assets/79.png"), // Replace with your asset
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => console.log("Menu pressed")}>
          <Ionicons name="menu" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerText}>Payment Overview</Text>
        <TouchableOpacity onPress={() => console.log("Notifications pressed")}>
          <Ionicons name="notifications-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Summary Section */}
      <View style={styles.summary}>
        <Text style={styles.summaryTitle}>Summary</Text>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Total Earnings</Text>
          <Text style={styles.summaryValue}>$12,345.67</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Refunds</Text>
          <Text style={styles.summaryValue}>$1,234.56</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryText}>Pending Payments</Text>
          <Text style={styles.summaryValue}>$567.89</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={[styles.summaryText, styles.totalText]}>Total</Text>
          <Text style={[styles.summaryValue, styles.totalValue]}>$11,678.00</Text>
        </View>
      </View>

      {/* Transaction List */}
      <Text style={styles.sectionTitle}>Transaction List</Text>
      <FlatList
        data={transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.transactionItem}>
            <Image source={item.image} style={styles.transactionImage} />
            <View style={styles.transactionDetails}>
              <Text style={styles.transactionTitle}>{item.title}</Text>
              <Text style={styles.transactionStatus}>{item.status}</Text>
              <Text style={styles.transactionDate}>{item.date}</Text>
            </View>
            <Text style={styles.transactionAmount}>{item.amount}</Text>
          </View>
        )}
      />

      {/* Filters */}
      <Text style={styles.sectionTitle}>Filters</Text>
      <FlatList
        data={filters}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.filterItem}>
            <Image source={item.image} style={styles.filterImage} />
            <View style={styles.filterDetails}>
              <Text style={styles.filterTitle}>{item.title}</Text>
              <Text style={styles.filterDescription}>{item.description}</Text>
            </View>
            <TouchableOpacity style={styles.applyButton}>
              <Text style={styles.applyButtonText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9f9f9",
    padding: 15,
    marginTop:'20',
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  headerText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    textAlign: "center",
    flex: 1,
    marginHorizontal: 10,
  },
  summary: {
    backgroundColor: "#fff",
    borderRadius: 8,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
  },
  summaryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 5,
  },
  summaryText: {
    color: "#555",
    fontSize: 14,
    marginBottom:'10',
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  totalText: {
    color:'black',
    fontWeight: "bold",
    fontSize: 16,
  },
  totalValue: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#000",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
    marginVertical: 10,
  },
  transactionItem: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  transactionImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 10,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  transactionStatus: {
    fontSize: 12,
    color: "#777",
    marginVertical: 2,
  },
  transactionDate: {
    fontSize: 12,
    color: "#aaa",
  },
  transactionAmount: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#4C6EF5",
  },
  filterItem: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  filterImage: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 10,
  },
  filterDetails: {
    flex: 1,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  filterDescription: {
    fontSize: 12,
    color: "#777",
  },
  applyButton: {
    backgroundColor: "#4C6EF5",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  applyButtonText: {
    fontSize: 12,
    color: "#fff",
  },
});
