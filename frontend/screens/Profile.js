import React, { useMemo } from "react";
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useUser, useAuth } from "@clerk/clerk-expo";
import Layout from "./Layout";
import { useOrders } from "../context/OrderContext"; // ✅ Import context

export default function Profile({ navigation }) {
  const { user } = useUser();
  const { signOut } = useAuth();
  const { orders } = useOrders(); // ✅ Use orders from context

  const setSignOut = () => {
    signOut();
    navigation.navigate('Login');
  };

  // ✅ Filter user’s orders and sort by createdAt
  const userOrders = useMemo(() => {
    return orders
      .filter(order => order?.customerId === user?.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [orders, user]);

  const latestOrder = userOrders[0];

  return (
    <Layout navigation={navigation}>
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Ionicons name="arrow-back" size={24} color="black" onPress={() => navigation.goBack()} />
          <Text style={styles.headerTitle}>Profile</Text>
          <Ionicons name="create-outline" size={24} color="black" />
        </View>

        <View style={styles.profileContainer}>
          <Image source={{ uri: user?.imageUrl }} style={styles.profileImage} />
          <Text style={styles.name}>{user?.fullName || "User"}</Text>
          <Text style={styles.username}>@{user?.emailAddresses[0].emailAddress.split("@")[0]}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.label}>Name</Text>
          <TextInput style={styles.input} value={user?.emailAddresses[0].emailAddress.split("@")[0]} editable={false} />

          <Text style={styles.label}>Email</Text>
          <TextInput style={styles.input} value={user?.emailAddresses[0].emailAddress || ""} editable={false} />
        </View>

        <View style={styles.accountSettings}>
          <Text style={styles.settingsTitle}>Account Settings</Text>
          <TouchableOpacity 
              style={styles.settingsOption} 
              onPress={() => navigation.navigate("OrderConformation")}
            >
              <Ionicons name="time-outline" size={20} color="black" />
              <View style={{ marginLeft: 10 }}>
                <Text style={styles.optionText}>Order History</Text>
                {latestOrder ? (
                  <Text style={styles.orderStatus}>
                    Latest Order Status: {latestOrder.status || "Processing"}
                  </Text>
                ) : (
                  <Text style={styles.orderStatus}>Click to view orders</Text>
                )}
              </View>
            </TouchableOpacity>

          <TouchableOpacity style={styles.settingsOption}>
            <Ionicons name="location-outline" size={20} color="black" />
            <Text style={styles.optionText}>Saved Addresses</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.logoutButton} onPress={setSignOut}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f7fa" },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 28, backgroundColor: "#fff" },
  headerTitle: { fontSize: 20, fontWeight: "bold" },
  profileContainer: { alignItems: "center", marginVertical: 30 },
  profileImage: { width: 100, height: 100, borderRadius: 50 },
  name: { fontSize: 24, fontWeight: "bold", marginTop: 10 },
  username: { fontSize: 16, color: "#888" },
  infoContainer: { backgroundColor: "#fff", padding: 16, marginHorizontal: 16, borderRadius: 8 },
  label: { fontSize: 14, color: "#555", marginTop: 10 },
  input: { backgroundColor: "#f0f0f0", padding: 10, borderRadius: 5, marginTop: 5 },
  accountSettings: { marginHorizontal: 16, backgroundColor: "#fff", padding: 16, borderRadius: 8 },
  settingsTitle: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  settingsOption: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  optionText: { fontSize: 16, marginLeft: 10 },
  orderStatus: { fontSize: 14, color: "#666", marginTop: 5 },
  logoutButton: { backgroundColor: "#e53935", padding: 15, borderRadius: 8, alignItems: "center", marginVertical: 20, marginHorizontal: 16 },
  logoutText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
