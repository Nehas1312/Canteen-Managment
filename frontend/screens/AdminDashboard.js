import React, { useEffect, useState, useMemo } from "react";
import { View, Text, ScrollView, Dimensions, StyleSheet, TextInput, TouchableOpacity, Alert, Switch } from "react-native";
import { Card, Button, ActivityIndicator, Chip, Divider, Searchbar, Menu, SegmentedButtons } from "react-native-paper";
import { LineChart, PieChart, BarChart } from "react-native-chart-kit";
import { useItems } from "../context/ItemsContext";
import { useOrders } from "../context/OrderContext";
import { useAuth } from "@clerk/clerk-expo";




const screenWidth = Dimensions.get("window").width;

const AdminDashboard = ({ navigation }) => {
  const { items: products, loading: productsLoading, fetchItems, addItem, deleteItem } = useItems();
  const { orders, loading: ordersLoading, fetchOrders, updateOrderStatus, deleteOrder } = useOrders();
  const [newProduct, setNewProduct] = useState({ foodName: "", category: "", price: "", description: "", stockQuantity: "", vegetarian: true, specialOffer: false, foodImage: "" });
  const [activeTab, setActiveTab] = useState("products"); // 'products' or 'orders'
  const [orderView, setOrderView] = useState("current"); // 'current' or 'history'
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all"); // 'all', 'pending', 'processing', 'completed', 'cancelled'
  const [sortBy, setSortBy] = useState("date-desc"); // 'date-desc', 'date-asc', 'amount-desc', 'amount-asc'
  const [menuVisible, setMenuVisible] = useState(false);
  const [chartType, setChartType] = useState("sales"); // 'sales', 'status', 'popular'
  const { signOut } = useAuth();

const setSignOut = () => {
  signOut();
  navigation.navigate('Login'); // Adjust route name if different
};

  useEffect(() => {
    fetchItems();
    fetchOrders();
  }, []);

  const handleAddProduct = async () => {
    try {
      if (!newProduct.foodName || !newProduct.category || !newProduct.price || !newProduct.stockQuantity) {
        Alert.alert("Validation Error", "Please fill in all required fields (Name, Category, Price, Stock).");
        return;
      }

      const productData = {
        foodName: newProduct.foodName.trim(),
        category: newProduct.category.trim(),
        price: Number(newProduct.price), // Ensure it's a number
        description: newProduct.description.trim(),
        stockQuantity: Number(newProduct.stockQuantity), // Ensure it's a number
        vegetarian: newProduct.vegetarian,
        specialOffer: newProduct.specialOffer,
        foodImage: newProduct.foodImage.trim() || "https://via.placeholder.com/150", // Default image if none provided
      };

      await addItem(productData);
      Alert.alert("Success", "Product added successfully!");
      setNewProduct({ foodName: "", category: "", price: "", description: "", stockQuantity: "", vegetarian: true, specialOffer: false, foodImage: "" });
    } catch (error) {
      console.error("Error adding product:", error);
      Alert.alert("Error", "Failed to add product. Please try again.");
    }
  };

  const handleDeleteProduct = (id) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this product?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        onPress: async () => {
          try {
            await deleteItem(id);
            Alert.alert("Success", "Product deleted successfully!");
          } catch (error) {
            console.error("Error deleting product:", error);
            Alert.alert("Error", "Failed to delete product.");
          }
        },
      },
    ]);
  };

  const handleDeleteOrder = (id) => {
    Alert.alert("Confirm Delete", "Are you sure you want to delete this order?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        onPress: async () => {
          try {
            await deleteOrder(id);
            Alert.alert("Success", "Order deleted successfully!");
          } catch (error) {
            console.error("Error deleting order:", error);
            Alert.alert("Error", "Failed to delete order.");
          }
        },
      },
    ]);
  };

  const handleUpdateOrderStatus = (id, newStatus) => {
    Alert.alert(
      "Update Order Status",
      `Are you sure you want to change the status to ${newStatus}?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Update",
          onPress: async () => {
            try {
              await updateOrderStatus(id, newStatus);
              Alert.alert("Success", "Order status updated successfully!");
              setMenuVisible(false);
            } catch (error) {
              console.error("Error updating order status:", error);
              Alert.alert("Error", "Failed to update order status.");
            }
          },
        },
      ]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending": return "#FFC107"; // Yellow
      case "Processing": return "#2196F3"; // Blue
      case "Completed": return "#4CAF50"; // Green
      case "Cancelled": return "#F44336"; // Red
      default: return "#757575"; // Grey
    }
  };

  // Filter and sort orders
  const getFilteredOrders = () => {
    let filteredOrders = [...orders];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filteredOrders = filteredOrders.filter(order =>
        order.customerName.toLowerCase().includes(query) ||
        order._id.toLowerCase().includes(query) ||
        order.items.some(item => item.foodName.toLowerCase().includes(query))
      );
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filteredOrders = filteredOrders.filter(order =>
        order.status.toLowerCase() === statusFilter.toLowerCase()
      );
    }

    // Apply sorting
    filteredOrders.sort((a, b) => {
      switch (sortBy) {
        case 'date-desc':
          return new Date(b.orderDate) - new Date(a.orderDate);
        case 'date-asc':
          return new Date(a.orderDate) - new Date(b.orderDate);
        case 'amount-desc':
          return b.totalAmount - a.totalAmount;
        case 'amount-asc':
          return a.totalAmount - b.totalAmount;
        default:
          return new Date(b.orderDate) - new Date(a.orderDate);
      }
    });

    return filteredOrders;
  };

  // Simplified status update without using Menu component
  const renderOrderStatusOptions = (orderId, currentStatus) => {
    return (
      <View style={styles.statusOptionsContainer}>
        <Text style={styles.statusLabel}>Status: </Text>
        <View style={styles.statusButtonsContainer}>
          <Button
            mode={currentStatus === "Pending" ? "contained" : "outlined"}
            onPress={() => handleUpdateOrderStatus(orderId, "Pending")}
            style={[styles.statusButton, {backgroundColor: currentStatus === "Pending" ? getStatusColor("Pending") : "transparent"}]}
            labelStyle={{color: currentStatus === "Pending" ? "white" : getStatusColor("Pending")}}
          >
            Pending
          </Button>
          
          <Button
            mode={currentStatus === "Processing" ? "contained" : "outlined"}
            onPress={() => handleUpdateOrderStatus(orderId, "Processing")}
            style={[styles.statusButton, {backgroundColor: currentStatus === "Processing" ? getStatusColor("Processing") : "transparent"}]}
            labelStyle={{color: currentStatus === "Processing" ? "white" : getStatusColor("Processing")}}
          >
            Processing
          </Button>
          <Button
            mode={currentStatus === "Completed" ? "contained" : "outlined"}
            onPress={() => handleUpdateOrderStatus(orderId, "Completed")}
            style={[styles.statusButton, {backgroundColor: currentStatus === "Completed" ? getStatusColor("Completed") : "transparent"}]}
            labelStyle={{color: currentStatus === "Completed" ? "white" : getStatusColor("Completed")}}
          >
            Completed
          </Button>
          <Button
            mode={currentStatus === "Cancelled" ? "contained" : "outlined"}
            onPress={() => handleUpdateOrderStatus(orderId, "Cancelled")}
            style={[styles.statusButton, {backgroundColor: currentStatus === "Cancelled" ? getStatusColor("Cancelled") : "transparent"}]}
            labelStyle={{color: currentStatus === "Cancelled" ? "white" : getStatusColor("Cancelled")}}
          >
            Cancelled
          </Button>
        </View>
      </View>
    );
  };

  // Generate chart data from orders
  const generateChartData = useMemo(() => {
    if (ordersLoading || orders.length === 0) {
      return {
        salesData: {
          labels: ["No Data"],
          datasets: [{ data: [0] }],
          totalSales: 0,
          percentageChange: 0
        },
        statusData: {
          labels: ["No Data"],
          data: [1],
          colors: ["#ccc"]
        },
        popularItems: {
          labels: ["No Data"],
          datasets: [{ data: [0] }]
        }
      };
    }

    // 1. Sales Trend Data (Last 6 months)
    const now = new Date();
    const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1);

    // Create array of last 6 months
    const months = [];
    const monthlyTotals = [];

    for (let i = 0; i < 6; i++) {
      const monthDate = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1);
      const monthName = monthDate.toLocaleString('default', { month: 'short' });
      months.push(monthName);
      monthlyTotals.push(0);
    }

    // Calculate sales for each month
    orders.forEach(order => {
      const orderDate = new Date(order.orderDate);
      if (orderDate >= sixMonthsAgo) {
        const monthIndex = orderDate.getMonth() - (now.getMonth() - 5);
        if (monthIndex >= 0 && monthIndex < 6) {
          monthlyTotals[monthIndex] += order.totalAmount;
        }
      }
    });

    // Calculate percentage change
    const currentMonthSales = monthlyTotals[5] || 0;
    const previousMonthSales = monthlyTotals[4] || 1; // Avoid division by zero
    const percentageChange = (((currentMonthSales - previousMonthSales) / previousMonthSales) * 100).toFixed(1);

    // 2. Order Status Distribution
    const statusCounts = {
      Pending: 0,
      Processing: 0,
      Completed: 0,
      Cancelled: 0
    };

    orders.forEach(order => {
      if (statusCounts.hasOwnProperty(order.status)) {
        statusCounts[order.status]++;
      }
    });

    const statusLabels = Object.keys(statusCounts).filter(status => statusCounts[status] > 0);
    const statusData = statusLabels.map(status => statusCounts[status]);
    const statusColors = statusLabels.map(status => getStatusColor(status));

    // 3. Popular Items
    const itemCounts = {};

    orders.forEach(order => {
      order.items.forEach(item => {
        if (!itemCounts[item.foodName]) {
          itemCounts[item.foodName] = 0;
        }
        itemCounts[item.foodName] += item.quantity;
      });
    });

    // Sort items by popularity and take top 5
    const sortedItems = Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);

    const popularItemLabels = sortedItems.map(([name]) => name.length > 10 ? name.substring(0, 10) + '...' : name);
    const popularItemData = sortedItems.map(([_, count]) => count);

    return {
      salesData: {
        labels: months,
        datasets: [{ data: monthlyTotals }],
        totalSales: currentMonthSales,
        percentageChange: percentageChange
      },
      statusData: {
        labels: statusLabels,
        data: statusData,
        colors: statusColors
      },
      popularItems: {
        labels: popularItemLabels,
        datasets: [{ data: popularItemData }]
      }
    };
  }, [orders, ordersLoading]);

  const { salesData, statusData, popularItems } = generateChartData;
  const totalSales = salesData.totalSales;
  const percentageChange = salesData.percentageChange;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Admin Dashboard</Text>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "products" && styles.activeTab]}
          onPress={() => setActiveTab("products")}
        >
          <Text style={[styles.tabText, activeTab === "products" && styles.activeTabText]}>Products</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "orders" && styles.activeTab]}
          onPress={() => setActiveTab("orders")}
        >
          <Text style={[styles.tabText, activeTab === "orders" && styles.activeTabText]}>Orders</Text>
        </TouchableOpacity>
      </View>

      {activeTab === "products" ? (
        // PRODUCTS TAB
        <View>
            {/* Header Row with Title and Logout */}
        <View style={styles.headerRow}>
          <Text style={styles.sectionTitle}>Logout</Text>
          <TouchableOpacity style={styles.logoutButton} onPress={setSignOut}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
          </View>
          {/* Add Product Form */}
          <View style={styles.addProductContainer}>
            <Text style={styles.sectionTitle}>Add New Product</Text>
            <TextInput placeholder="Food Name *" value={newProduct.foodName} onChangeText={(text) => setNewProduct({ ...newProduct, foodName: text })} style={styles.input} />
            <TextInput placeholder="Category *" value={newProduct.category} onChangeText={(text) => setNewProduct({ ...newProduct, category: text })} style={styles.input} />
            <TextInput placeholder="Price *" value={newProduct.price} onChangeText={(text) => setNewProduct({ ...newProduct, price: text })} style={styles.input} keyboardType="numeric" />
            <TextInput placeholder="Description" value={newProduct.description} onChangeText={(text) => setNewProduct({ ...newProduct, description: text })} style={styles.input} />
            <TextInput placeholder="Stock Quantity *" value={newProduct.stockQuantity} onChangeText={(text) => setNewProduct({ ...newProduct, stockQuantity: text })} style={styles.input} keyboardType="numeric" />
            <TextInput placeholder="Food Image URL" value={newProduct.foodImage} onChangeText={(text) => setNewProduct({ ...newProduct, foodImage: text })} style={styles.input} />

            {/* Vegetarian Switch */}
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Vegetarian</Text>
              <Switch
                value={newProduct.vegetarian}
                onValueChange={(value) => setNewProduct({ ...newProduct, vegetarian: value })}
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                thumbColor={newProduct.vegetarian ? "#4285F4" : "#f4f3f4"}
              />
            </View>

            {/* Special Offer Switch */}
            <View style={styles.switchContainer}>
              <Text style={styles.switchLabel}>Special Offer</Text>
              <Switch
                value={newProduct.specialOffer}
                onValueChange={(value) => setNewProduct({ ...newProduct, specialOffer: value })}
                trackColor={{ false: "#767577", true: "#81b0ff" }}
                thumbColor={newProduct.specialOffer ? "#4285F4" : "#f4f3f4"}
              />
            </View>

            <TouchableOpacity onPress={handleAddProduct} style={styles.addButton}>
              <Text style={styles.addButtonText}>Add Product</Text>
            </TouchableOpacity>
          </View>

          {/* Dashboard Analytics */}
          <View style={styles.analyticsContainer}>
            {/* Chart Type Selector */}
            <SegmentedButtons
              value={chartType}
              onValueChange={setChartType}
              buttons={[
                { value: 'sales', label: 'Sales' },
                { value: 'status', label: 'Status' },
                { value: 'popular', label: 'Popular Items' }
              ]}
              style={styles.chartTypeSelector}
            />

            {chartType === 'sales' && (
              <View>
                <Text style={styles.sectionTitle}>Sales Trends</Text>
                <Text style={styles.salesValue}>₹{totalSales.toFixed(2)}</Text>
                <Text style={[styles.salesChange, { color: percentageChange >= 0 ? "green" : "red" }]}>
                  Last Month {percentageChange >= 0 ? `+${percentageChange}%` : `${percentageChange}%`}
                </Text>

                <LineChart
                  data={{
                    labels: salesData.labels,
                    datasets: salesData.datasets,
                    legend: ["Monthly Sales"]
                  }}
                  width={screenWidth - 20}
                  height={220}
                  chartConfig={{
                    backgroundGradientFrom: "#fff",
                    backgroundGradientTo: "#fff",
                    decimalPlaces: 0,
                    color: () => `#4285F4`,
                    labelColor: () => `#333`,
                    propsForDots: {
                      r: "6",
                      strokeWidth: "2",
                      stroke: "#ffa726"
                    }
                  }}
                  bezier
                  style={styles.chart}
                />
              </View>
            )}

            {chartType === 'status' && (
              <View>
                <Text style={styles.sectionTitle}>Order Status Distribution</Text>
                {statusData.labels.length > 1 ? (
                  <PieChart
                    data={statusData.labels.map((label, index) => ({
                      name: label,
                      count: statusData.data[index],
                      color: statusData.colors[index],
                      legendFontColor: "#7F7F7F",
                      legendFontSize: 12
                    }))}
                    width={screenWidth - 20}
                    height={220}
                    chartConfig={{
                      backgroundGradientFrom: "#fff",
                      backgroundGradientTo: "#fff",
                      color: () => `#000`,
                    }}
                    accessor={"count"}
                    backgroundColor={"transparent"}
                    paddingLeft={"15"}
                    absolute
                    style={styles.chart}
                  />
                ) : (
                  <Text style={styles.noDataText}>No status data available</Text>
                )}
              </View>
            )}

            {chartType === 'popular' && (
              <View>
                <Text style={styles.sectionTitle}>Most Popular Items</Text>
                {popularItems.labels.length > 1 && popularItems.labels[0] !== "No Data" ? (
                  <BarChart
                    data={{
                      labels: popularItems.labels,
                      datasets: popularItems.datasets
                    }}
                    width={screenWidth - 20}
                    height={220}
                    yAxisLabel=""
                    chartConfig={{
                      backgroundGradientFrom: "#fff",
                      backgroundGradientTo: "#fff",
                      decimalPlaces: 0,
                      color: () => `#FF6384`,
                      labelColor: () => `#333`,
                      style: {
                        borderRadius: 16
                      },
                    }}
                    style={styles.chart}
                  />
                ) : (
                  <Text style={styles.noDataText}>No item popularity data available</Text>
                )}
              </View>
            )}
          </View>

          {/* Product List */}
          <Text style={styles.sectionTitle}>Product List</Text>

          {productsLoading ? (
            <ActivityIndicator size="large" color="#4285F4" style={{ marginVertical: 20 }} />
          ) : products.length === 0 ? (
            <Text style={styles.noProductsText}>No products available</Text>
          ) : (
            products.map((product) => (
              <Card key={product._id} style={styles.productCard}>
                <Card.Cover source={{ uri: product.foodImage }} style={styles.productImage} />
                <Card.Content>
                  <Text style={styles.productTitle}>{product.foodName}</Text>
                  <Text style={styles.productCategory}>{product.category}</Text>
                  <Text style={styles.productPrice}>₹{product.price}</Text>
                  <Text style={styles.productDescription}>{product.description}</Text>
                  <View style={styles.productDetails}>
                    <Text style={styles.productStock}>Stock: {product.stockQuantity}</Text>
                    <Text style={[styles.productTag, { backgroundColor: product.vegetarian ? '#4CAF50' : '#FF9800' }]}>
                      {product.vegetarian ? 'Vegetarian' : 'Non-Vegetarian'}
                    </Text>
                    {product.specialOffer && (
                      <Text style={[styles.productTag, { backgroundColor: '#F44336' }]}>Special Offer</Text>
                    )}
                  </View>
                  <View style={styles.buttonContainer}>
                    <Button
                      mode="contained"
                      onPress={() => navigation.navigate('AddEditFood', { id: product._id })}
                      style={styles.editButton}
                    >
                      Edit
                    </Button>
                    <Button
                      mode="contained"
                      onPress={() => handleDeleteProduct(product._id)}
                      style={styles.deleteButton}
                    >
                      Delete
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))
          )}
        </View>
      ) : (
        // ORDERS TAB
        <View>
          {/* Order View Tabs */}
          <SegmentedButtons
            value={orderView}
            onValueChange={setOrderView}
            buttons={[
              { value: 'current', label: 'Current Orders' },
              { value: 'history', label: 'Order History' },
            ]}
            style={styles.segmentedButtons}
          />

          {/* Search and Filter Bar */}
          <View style={styles.searchFilterContainer}>
            <Searchbar
              placeholder="Search orders..."
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchBar}
            />

            <View style={styles.filterContainer}>
              <Menu
                visible={menuVisible}
                onDismiss={() => setMenuVisible(false)}
                anchor={
                  <Button
                    mode="outlined"
                    onPress={() => setMenuVisible(true)}
                    style={styles.filterButton}
                    icon="filter-variant"
                  >
                    Filter
                  </Button>
                }
              >
                <Menu.Item
                  title="All Status"
                  onPress={() => {
                    setStatusFilter('all');
                    setMenuVisible(false);
                  }}
                  leadingIcon="filter-outline"
                />
                <Menu.Item
                  title="Pending"
                  onPress={() => {
                    setStatusFilter('pending');
                    setMenuVisible(false);
                  }}
                  leadingIcon="clock-outline"
                />
                <Menu.Item
                  title="Processing"
                  onPress={() => {
                    setStatusFilter('processing');
                    setMenuVisible(false);
                  }}
                  leadingIcon="progress-clock"
                />
                <Menu.Item
                  title="Completed"
                  onPress={() => {
                    setStatusFilter('completed');
                    setMenuVisible(false);
                  }}
                  leadingIcon="check-circle-outline"
                />
                <Menu.Item
                  title="Cancelled"
                  onPress={() => {
                    setStatusFilter('cancelled');
                    setMenuVisible(false);
                  }}
                  leadingIcon="close-circle-outline"
                />
                <Divider />
                <Menu.Item
                  title="Newest First"
                  onPress={() => {
                    setSortBy('date-desc');
                    setMenuVisible(false);
                  }}
                  leadingIcon="sort-calendar-descending"
                />
                <Menu.Item
                  title="Oldest First"
                  onPress={() => {
                    setSortBy('date-asc');
                    setMenuVisible(false);
                  }}
                  leadingIcon="sort-calendar-ascending"
                />
                <Menu.Item
                  title="Highest Amount"
                  onPress={() => {
                    setSortBy('amount-desc');
                    setMenuVisible(false);
                  }}
                  leadingIcon="sort-numeric-descending"
                />
                <Menu.Item
                  title="Lowest Amount"
                  onPress={() => {
                    setSortBy('amount-asc');
                    setMenuVisible(false);
                  }}
                  leadingIcon="sort-numeric-ascending"
                />
              </Menu>
            </View>
          </View>

          {/* Filter Status Indicators */}
          <View style={styles.activeFiltersContainer}>
            {statusFilter !== 'all' && (
              <Chip
                mode="outlined"
                onClose={() => setStatusFilter('all')}
                style={styles.filterChip}
              >
                Status: {statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
              </Chip>
            )}

            <Chip
              mode="outlined"
              style={styles.filterChip}
            >
              Sort: {sortBy === 'date-desc' ? 'Newest First' :
                    sortBy === 'date-asc' ? 'Oldest First' :
                    sortBy === 'amount-desc' ? 'Highest Amount' : 'Lowest Amount'}
            </Chip>
          </View>

          <Text style={styles.sectionTitle}>
            {orderView === 'current' ? 'Current Orders' : 'Order History'}
            {statusFilter !== 'all' && ` - ${statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}`}
          </Text>

          {ordersLoading ? (
            <ActivityIndicator size="large" color="#4285F4" style={{ marginVertical: 20 }} />
          ) : getFilteredOrders().length === 0 ? (
            <Text style={styles.noProductsText}>No orders available</Text>
          ) : (
            getFilteredOrders().map((order) => (
              <Card key={order._id} style={styles.orderCard}>
                <Card.Content>
                  <View style={styles.orderHeader}>
                    <View>
                      <Text style={styles.orderTitle}>Order #{order._id.substring(order._id.length - 6)}</Text>
                      <Text style={styles.orderDate}>
                        {new Date(order.orderDate).toLocaleString()}
                      </Text>
                    </View>
                    <Chip
                      mode="outlined"
                      textStyle={{ color: getStatusColor(order.status) }}
                      style={{ borderColor: getStatusColor(order.status) }}
                    >
                      {order.status}
                    </Chip>
                  </View>

                  <Divider style={styles.divider} />

                  <Text style={styles.customerInfo}>Customer: {order.customerName}</Text>
                  {order.customerEmail && <Text style={styles.customerInfo}>Email: {order.customerEmail}</Text>}
                  {order.customerPhone && <Text style={styles.customerInfo}>Phone: {order.customerPhone}</Text>}

                  <Text style={styles.itemsHeader}>Items:</Text>
                  {order.items.map((item, index) => (
                    <View key={index} style={styles.orderItem}>
                      <Text style={styles.itemName}>{item.foodName} x{item.quantity}</Text>
                      <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
                    </View>
                  ))}

                  <View style={styles.totalContainer}>
                    <Text style={styles.totalLabel}>Total Amount:</Text>
                    <Text style={styles.totalAmount}>₹{order.totalAmount}</Text>
                  </View>

                  {renderOrderStatusOptions(order._id, order.status)}

                  <View style={styles.orderActions}>
                    <Button
                      mode="contained"
                      onPress={() => handleDeleteOrder(order._id)}
                      style={styles.deleteOrderButton}
                    >
                      Delete Order
                    </Button>
                  </View>
                </Card.Content>
              </Card>
            ))
          )}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({



  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  
  logoutButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    backgroundColor: '#e53935',
    borderRadius: 8,
  },
  
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  

  container: { flex: 1, backgroundColor: "#f8f9fa", padding: 15 },
  title: { fontSize: 26, fontWeight: "bold", textAlign: "center", marginBottom: 20, color: "#333" },
  sectionTitle: { fontSize: 20, fontWeight: "bold", marginVertical: 15, color: "#555" },
  input: { borderWidth: 1, borderColor: "#ccc", borderRadius: 8, padding: 12, marginBottom: 12, backgroundColor: "#fff" },
  addButton: { backgroundColor: "#007BFF", padding: 12, borderRadius: 8, alignItems: "center", marginTop: 10 },
  addButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
  salesValue: { fontSize: 22, fontWeight: "bold", marginBottom: 5 },
  salesChange: { fontSize: 18, marginBottom: 15 },
  chart: { borderRadius: 10, marginVertical: 10 },
  productCard: { marginBottom: 15, backgroundColor: "#fff", borderRadius: 10, overflow: "hidden" },
  productImage: { height: 180 },
  productTitle: { fontSize: 18, fontWeight: "bold", marginVertical: 5 },
  productCategory: { fontSize: 14, color: "#888" },
  productPrice: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  productDescription: { fontSize: 14, color: "#555", marginBottom: 10 },
  productDetails: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10 },
  productStock: { fontSize: 14, color: "#555", marginRight: 10 },
  productTag: { fontSize: 12, color: "white", padding: 4, borderRadius: 4, marginRight: 5, marginBottom: 5 },
  buttonContainer: { flexDirection: "row", justifyContent: "space-between" },
  editButton: { backgroundColor: "#4285F4", flex: 1, marginRight: 5 },
  deleteButton: { backgroundColor: "#FF3B30", flex: 1, marginLeft: 5 },
  noProductsText: { fontSize: 16, color: "#888", textAlign: "center", marginVertical: 20 },
  switchContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 15 },
  switchLabel: { fontSize: 16, color: "#333" },

  // Tab Navigation
  tabContainer: { flexDirection: "row", marginBottom: 20, borderRadius: 8, overflow: "hidden" },
  tab: { flex: 1, padding: 12, backgroundColor: "#f0f0f0", alignItems: "center" },
  activeTab: { backgroundColor: "#4285F4" },
  tabText: { fontSize: 16, fontWeight: "bold", color: "#555" },
  activeTabText: { color: "#fff" },

  // Order Styles
  orderCard: { marginBottom: 15, backgroundColor: "#fff", borderRadius: 10 },
  orderHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  orderTitle: { fontSize: 18, fontWeight: "bold" },
  orderDate: { fontSize: 14, color: "#888", marginTop: 2 },
  divider: { marginVertical: 10 },
  customerInfo: { fontSize: 14, marginBottom: 5, color: "#555" },
  itemsHeader: { fontSize: 16, fontWeight: "bold", marginTop: 10, marginBottom: 5 },
  orderItem: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  itemName: { fontSize: 14 },
  itemPrice: { fontSize: 14, fontWeight: "bold" },
  totalContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 15, paddingTop: 10, borderTopWidth: 1, borderTopColor: "#eee" },
  totalLabel: { fontSize: 16, fontWeight: "bold" },
  totalAmount: { fontSize: 18, fontWeight: "bold", color: "#4285F4" },
  orderActions: { flexDirection: "row", marginTop: 15, alignItems: "center" },
  deleteOrderButton: { backgroundColor: "#FF3B30", marginLeft: 10 },

  // Status update styles
  statusOptionsContainer: { marginTop: 10 },
  statusLabel: { fontSize: 16, fontWeight: "bold", marginBottom: 5 },
  statusButtonsContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10 },
  statusButton: { margin: 2, borderRadius: 4, padding: 2 },

  // Order History and Filtering styles
  segmentedButtons: { marginBottom: 15 },
  searchFilterContainer: { flexDirection: "row", marginBottom: 10, alignItems: "center" },
  searchBar: { flex: 1, marginRight: 10, height: 40 },
  filterContainer: { marginLeft: 5 },
  filterButton: { height: 40, justifyContent: "center" },
  activeFiltersContainer: { flexDirection: "row", flexWrap: "wrap", marginBottom: 10 },
  filterChip: { marginRight: 5, marginBottom: 5 },

  // Analytics and Chart styles
  analyticsContainer: { marginVertical: 15, backgroundColor: "#fff", padding: 15, borderRadius: 10 },
  chartTypeSelector: { marginBottom: 15 },
  noDataText: { textAlign: "center", fontSize: 16, color: "#888", marginVertical: 30 },
});

export default AdminDashboard;
