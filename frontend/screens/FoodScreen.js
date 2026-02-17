import React from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { Feather, MaterialIcons } from "@expo/vector-icons";

const FoodManagement = () => {
  const data = [
    {
      id: "1",
      name: "Chocolate Cake",
      category: "Dessert",
      status: "In Stock",
      statusColor: "#007AFF",
      image: require("../assets/69.png"),
    },
    {
      id: "2",
      name: "Caesar Salad",
      category: "Salad",
      status: "In Stock",
      statusColor: "#007AFF",
      image: require("../assets/70.png"),
    },
    {
      id: "3",
      name: "Grilled Salmon",
      category: "Main Course",
      status: "Out of Stock",
      statusColor: "#FF3B30",
      image: require("../assets/71.png"),
    },
    {
      id: "4",
      name: "Spaghetti Carbonara",
      category: "Main Course",
      status: "In Stock",
      statusColor: "#007AFF",
      image: require("../assets/72.png"),
    },
  ];

  const renderItem = ({ item }) => (
    <View style={styles.card}>
      <Image source={item.image} style={styles.foodImage} /> {/* Fixed */}
      <View style={styles.infoContainer}>
        <Text style={styles.foodName}>{item.name}</Text>
        <Text style={styles.foodCategory}>{item.category}</Text>
        <Text style={[styles.foodStatus, { color: item.statusColor }]}>
          {item.status}
        </Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Food Management</Text>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Feather name="search" size={20} color="#8E8E93" />
        <TextInput
          placeholder="Search food items..."
          style={styles.searchInput}
          placeholderTextColor="#8E8E93"
        />
        <MaterialIcons name="mic" size={20} color="#8E8E93" />
      </View>

      {/* Food List */}
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.fab}>
        <Text style={styles.fabText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f4f8", // soft bluish-gray for cleaner UI
    paddingHorizontal: 16,
    paddingTop: 16,
    margin: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 20,
    color: "#1e293b", // slate-900
  },
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    marginLeft: 10,
    color: "#334155", // slate-700
  },
  listContainer: {
    paddingBottom: 100,
  },
  card: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 20,
    padding: 12,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#e2e8f0", // light border
  },
  foodImage: {
    width: 100,
    height: 100,
    borderRadius: 12,
    marginRight: 14,
  },
  infoContainer: {
    flex: 1,
  },
  foodName: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
    color: "#0f172a", // dark slate
  },
  foodCategory: {
    fontSize: 14,
    color: "#64748b", // muted text
    marginBottom: 4,
  },
  foodStatus: {
    fontSize: 14,
    fontWeight: "600",
    color: "#16a34a", // green for active status
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
    backgroundColor: "#2563eb", // indigo-600
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  fabText: {
    fontSize: 30,
    color: "#ffffff",
    fontWeight: "bold",
  },
});


export default FoodManagement;
