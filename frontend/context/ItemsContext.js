import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import { API_ENDPOINTS } from "../config";

// Use the API endpoint from the config file
const API_URL = API_ENDPOINTS.FOOD_ITEMS;

const ItemsContext = createContext();

export const ItemsProvider = ({ children }) => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all items
  const fetchItems = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setItems(response.data);
      setError(null);
    } catch (error) {
      console.error("Error fetching items:", error);
      setError("Failed to load items. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  // Get item by ID
  const getItemById = async (id) => {
    try {
      const response = await axios.get(`${API_URL}/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching item with ID ${id}:`, error);
      return null;
    }
  };

  // Add new item
  const addItem = async (item) => {
    try {
      const response = await axios.post(API_URL, item, {
        headers: { "Content-Type": "application/json" },
      });
      setItems([...items, response.data]);
      return response.data;
    } catch (error) {
      console.error("Error adding item:", error);
      throw error;
    }
  };

  // Update existing item
  const updateItem = async (id, updatedItem) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updatedItem, {
        headers: { "Content-Type": "application/json" },
      });
      setItems(items.map(item => item._id === id ? response.data : item));
      return response.data;
    } catch (error) {
      console.error(`Error updating item with ID ${id}:`, error);
      throw error;
    }
  };

  // Delete item
  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setItems(items.filter(item => item._id !== id));
      return true;
    } catch (error) {
      console.error(`Error deleting item with ID ${id}:`, error);
      throw error;
    }
  };

  // Load items on initial render
  useEffect(() => {
    fetchItems();
  }, []);

  return (
    <ItemsContext.Provider
      value={{
        items,
        loading,
        error,
        fetchItems,
        getItemById,
        addItem,
        updateItem,
        deleteItem,
      }}
    >
      {children}
    </ItemsContext.Provider>
  );
};

// Custom hook to use the items context
export const useItems = () => {
  const context = useContext(ItemsContext);
  if (!context) {
    throw new Error("useItems must be used within an ItemsProvider");
  }
  return context;
};
