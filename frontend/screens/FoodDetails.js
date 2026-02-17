import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Layout from './Layout'


const FoodDetailsScreen = ({navigation}) => {
  const [quantity, setQuantity] = useState(1);

  const relatedItems = [
    {
      id: '1',
      name: 'Margherita Pizza',
      rating: 4.7,
      reviews: 120,
      price: 8.99,
      discount: 11.99,
      discountPercentage: '20%',
      image: require('../assets/15.png'),
    },
    {
      id: '2',
      name: 'Caesar Salad',
      rating: 4.3,
      reviews: 85,
      price: 6.99,
      discount: 8.99,
      discountPercentage: '20%',
      image: require('../assets/34.png'),
    },
  ];

  return (
    <Layout navigation={navigation}>
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={24} color="black" />
        <Text style={styles.headerTitle}>Food Details</Text>
        <Ionicons name="cart-outline" size={24} color="black" />
      </View>

      {/* Food Image */}
      <Image
        source={require('../assets/10.png')}
        style={styles.foodImage}
      />

      {/* Food Details */}
      <View style={styles.detailsContainer}>
        <Text style={styles.foodTitle}>Spaghetti Carbonara</Text>
        <Text style={styles.foodDescription}>
          Spaghetti Carbonara is a classic Italian pasta dish made with eggs,
          cheese, pancetta, and pepper. The creamy sauce is created by tossing
          the hot pasta with raw eggs and grated cheese...
        </Text>
        <View style={styles.statsContainer}>
          <View style={styles.statBox}>
            <Text style={styles.statText}>$12.99</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statText}>⭐ 4.5</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statText}>⏱ 20 mins</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statText}>🔥 500 kcal</Text>
          </View>
        </View>
      </View>

      {/* Customization Section */}
      <Text style={styles.sectionTitle}>Customization Options</Text>
      <View style={styles.customizationContainer}>
        <Text style={styles.customizationText}>Size</Text>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(Math.max(1, quantity - 1))}>
            <Ionicons name="remove" size={20} color="black" />
          </TouchableOpacity>
          <Text style={styles.quantityText}>{quantity}</Text>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => setQuantity(quantity + 1)}>
            <Ionicons name="add" size={20} color="black" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Related Items */}
      <Text style={styles.sectionTitle}>Related Items</Text>
      <FlatList
  horizontal
  data={relatedItems}
  keyExtractor={(item) => item.id}
  renderItem={({ item }) => (
    <View style={styles.relatedItem}>
      <Image
        source={
          typeof item.image === 'string' // Check if it's a URL
            ? { uri: item.image }
            : item.image // Use `require()` for local images
        }
        style={styles.relatedImage}
      />
      <Text style={styles.relatedTitle}>{item.name}</Text>
      <Text style={styles.relatedPrice}>
        Sale: ${item.price}{' '}
        <Text style={styles.strikeThrough}>${item.discount}</Text>
      </Text>
      <Text style={styles.relatedRating}>
        ⭐ {item.rating} ({item.reviews})
      </Text>
    </View>
  )}
    />
      {/* Add to Cart Button */}
      <TouchableOpacity style={styles.addToCartButton}>
        <Ionicons name="cart-outline" size={24} color="white" />
      </TouchableOpacity>
    </View>
    </Layout>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fdfdfd',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  foodImage: {
    width: '100%',
    height: 220,
    borderRadius: 16,
    marginBottom: 20,
  },
  detailsContainer: {
    marginBottom: 20,
  },
  foodTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 6,
  },
  foodDescription: {
    fontSize: 15,
    color: '#666',
    lineHeight: 22,
    marginBottom: 12,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  statBox: {
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    padding: 10,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 4,
  },
  statText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#444',
    marginVertical: 10,
  },
  customizationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
    padding: 10,
    borderRadius: 10,
  },
  customizationText: {
    fontSize: 14,
    color: '#555',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  quantityButton: {
    padding: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  quantityText: {
    marginHorizontal: 10,
    fontSize: 16,
    fontWeight: '500',
  },
  relatedItem: {
    marginRight: 16,
    width: 140,
  },
  relatedImage: {
    width: '100%',
    height: 100,
    borderRadius: 10,
  },
  relatedTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginTop: 6,
    color: '#333',
  },
  relatedPrice: {
    fontSize: 13,
    color: 'green',
    marginTop: 2,
  },
  strikeThrough: {
    textDecorationLine: 'line-through',
    color: '#999',
  },
  relatedRating: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  addToCartButton: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    backgroundColor: '#e53935', // More Zomato-like red
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 30,
    elevation: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
});


export default FoodDetailsScreen;
