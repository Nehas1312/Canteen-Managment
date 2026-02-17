import React, { useState, useEffect } from "react";
import {
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Switch,
  Image,
  FlatList,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialIcons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import { useItems } from "../context/ItemsContext"; // Import ItemsContext

const AddEditFoodItem = ({ route, navigation }) => {
  const { addItem, updateItem, getItemById } = useItems();

  const foodItemId = route?.params?.id || null; // Get the ID if editing an item

  const [foodName, setFoodName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [vegetarian, setVegetarian] = useState(true);
  const [specialOffer, setSpecialOffer] = useState(false);
  const [foodImage, setFoodImage] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);

  const categories = ["Appetizer", "Main Course", "Dessert", "Beverage", "Snacks"];

  useEffect(() => {
    if (foodItemId) {
      fetchFoodItemDetails();
    }
  }, [foodItemId]);

  const fetchFoodItemDetails = async () => {
    const item = await getItemById(foodItemId);
    if (item) {
      setFoodName(item.foodName);
      setCategory(item.category);
      setPrice(String(item.price));
      setDescription(item.description);
      setStockQuantity(String(item.stockQuantity));
      setVegetarian(item.vegetarian);
      setSpecialOffer(item.specialOffer);
      setFoodImage(item.foodImage);
    }
  };

  const handleSave = async () => {
    const foodItem = {
      foodName,
      category,
      price: parseFloat(price),
      description,
      stockQuantity: parseInt(stockQuantity, 10),
      vegetarian,
      specialOffer,
      foodImage,
    };

    if (foodItemId) {
      await updateItem(foodItemId, foodItem);
    } else {
      await addItem(foodItem);
    }
    navigation.goBack();
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialCommunityIcons name="silverware-fork-knife" size={30} color="#333" />
        </TouchableOpacity>
        <Text style={styles.title}>{foodItemId ? "Edit" : "Add"} Food Item</Text>
      </View>

      {/* Food Name */}
      <Text style={styles.label}>Food Name</Text>
      <TextInput style={styles.input} value={foodName} onChangeText={setFoodName} placeholder="Enter food name" />

      {/* Category Dropdown */}
      <Text style={styles.label}>Category</Text>
      <TouchableOpacity style={styles.categoryContainer} onPress={() => setShowDropdown(!showDropdown)}>
        <TextInput style={[styles.input, styles.categoryInput]} value={category} placeholder="Select category" editable={false} />
        <Text style={styles.downArrow}>⌄</Text>
      </TouchableOpacity>

      {showDropdown && (
        <View style={styles.dropdown}>
          <FlatList
            data={categories}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.dropdownItem} onPress={() => { setCategory(item); setShowDropdown(false); }}>
                <Text style={styles.dropdownItemText}>{item}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* Price */}
      <Text style={styles.label}>Price</Text>
      <TextInput style={styles.input} value={price} onChangeText={setPrice} placeholder="Enter price" keyboardType="decimal-pad" />

      {/* Description */}
      <Text style={styles.label}>Description</Text>
      <TextInput style={[styles.input, styles.textArea]} value={description} onChangeText={setDescription} placeholder="Enter description" multiline />

      {/* Stock Quantity */}
      <Text style={styles.label}>Stock Quantity</Text>
      <TextInput style={styles.input} value={stockQuantity} onChangeText={setStockQuantity} placeholder="Enter stock quantity" keyboardType="numeric" />

      {/* Image Upload */}
      <TouchableOpacity style={styles.imageUploadContainer} onPress={() => console.log("Upload Image")}>
        {foodImage ? <Image source={{ uri: foodImage }} style={styles.uploadedImage} /> : <Icon name="photo-camera" size={36} color="#999" />}
      </TouchableOpacity>

      {/* Vegetarian & Special Offer Switches */}
      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>Vegetarian</Text>
        <Switch value={vegetarian} onValueChange={setVegetarian} />
      </View>

      <View style={styles.switchContainer}>
        <Text style={styles.switchLabel}>Special Offer</Text>
        <Switch value={specialOffer} onValueChange={setSpecialOffer} />
      </View>

      {/* Save & Cancel Buttons */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.cancelButton} onPress={() => navigation.goBack()}>
        <Text style={styles.cancelButtonText}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "white",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#333",
    marginLeft: 20,
  },
  label: {
    fontSize: 17,
    marginBottom: 8,
    color: "#333",
    fontWeight: "700",
  },
  input: {
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    padding: 10,
    backgroundColor: "#F8F8F8",
    fontSize: 16,
    marginBottom: 15,
  },
  categoryContainer: { position: "relative" },
  categoryInput: { paddingRight: 30 },
  downArrow: { position: "absolute", right: 10, top: 10, fontSize: 20, color: "#999" },
  textArea: { height: 80, textAlignVertical: "top" },
  imageUploadContainer: {
    marginTop: 10,
    width: "100%",
    height: 120,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
    marginBottom: 20,
  },
  uploadedImage: { width: "100%", height: "100%", borderRadius: 8, resizeMode: "cover" },
  switchContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 20 },
  switchLabel: { fontSize: 16, color: "#333" },
  saveButton: { backgroundColor: "#35D7FF", padding: 15, borderRadius: 8, alignItems: "center", marginBottom: 10 },
  saveButtonText: { color: "#FFF", fontSize: 16, fontWeight: "600" },
  cancelButton: { backgroundColor: "#F8F8F8", padding: 15, borderRadius: 8, alignItems: "center" },
  cancelButtonText: { color: "black", fontSize: 16, fontWeight: "600" },
  dropdown: { position: "absolute", top: 40, left: 0, right: 0, maxHeight: 200, backgroundColor: "#FFF", zIndex: 10 },
  dropdownItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: "#DDD" },
  dropdownItemText: { fontSize: 16, color: "#333" },
});

export default AddEditFoodItem;
