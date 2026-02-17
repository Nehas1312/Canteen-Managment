// Configuration file for API URLs and other settings

// For React Native, we need to use the special IP address 10.0.2.2 for Android emulator
// or your computer's actual IP address for physical devices
// You can also use your actual IP address (e.g., 192.168.1.100) for physical devices

// Base API URL - Try using the actual IP address of your machine
// If you're using a physical device, use your computer's IP address on your local network
// If you're using an emulator, try 10.0.2.2 or localhost
export const BASE_API_URL = "http://192.168.150.146:5000/api";

// API endpoints
export const API_ENDPOINTS = {
  FOOD_ITEMS: `${BASE_API_URL}/food-items`,
  ORDERS: `${BASE_API_URL}/orders`,
};
