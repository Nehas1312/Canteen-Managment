const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const {foodItems} = require('./data.js');
const app = express();
const PORT = process.env.PORT || 5000;
require("dotenv").config();

// Middleware
app.use(express.json({ limit: '10mb' }));

// Configure CORS with specific options
app.use(cors({
  origin: '*', // Allow all origins
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Add request logging middleware
app.use((req, _, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Connection Error:", err));

// Define Mongoose Schema & Models
const foodItemSchema = new mongoose.Schema({
  foodName: { type: String, required: true },
  category: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  stockQuantity: { type: Number, required: true },
  vegetarian: { type: Boolean, default: true },
  specialOffer: { type: Boolean, default: false },
  foodImage: { type: String },
});

// Order Item Schema (for items within an order)
const orderItemSchema = new mongoose.Schema({
  foodItem: { type: mongoose.Schema.Types.ObjectId, ref: 'FoodItem' },
  foodName: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
  foodImage: { type: String },
});

// Order Schema
const orderSchema = new mongoose.Schema({
  customerName: { type: String, required: true },
  customerEmail: { type: String },
  customerPhone: { type: String },
  items: [orderItemSchema],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    required: true,
    enum: ['Pending', 'Processing', 'Completed', 'Cancelled'],
    default: 'Pending'
  },
  paymentMethod: { type: String, default: 'UPI' },
  orderDate: { type: Date, default: Date.now },
  notes: { type: String },
});

const FoodItem = mongoose.model("FoodItem", foodItemSchema);
const Order = mongoose.model("Order", orderSchema);
// FoodItem.insertMany(foodItems)
//   .then((docs) => {
//     console.log('Food items inserted:', docs);
//     // Save the ObjectIds for use in orders
//   })
//   .catch((err) => console.error('Error inserting food items:', err));
// CRUD Routes

// Create a new food item
app.post("/api/food-items", async (req, res) => {
  try {
    console.log("Post hello")
    const newItem = new FoodItem(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});
//create many food items
app.post("/api/food-items/many", async (req, res) => {
  try {
    const newItems = await FoodItem.insertMany(req.body);
    res.status(201).json(newItems);
    console.log("New items created:");
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});




// Read all food items
app.get("/api/food-items", async (_, res) => {
  try {
    const items = await FoodItem.find();
    console.log("Hello")
    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Read a single food item by ID
app.get("/api/food-items/:id", async (req, res) => {
  try {
    const item = await FoodItem.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(item);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a food item by ID
app.put("/api/food-items/:id", async (req, res) => {
  try {
    const updatedItem = await FoodItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) return res.status(404).json({ message: "Item not found" });
    res.status(200).json(updatedItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a food item by ID
app.delete("/api/food-items/:id", async (req, res) => {
  try {
    const deletedItem = await FoodItem.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ message: "Item not found" });
    res.status(200).json({ message: "Item deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Order API Endpoints

// Create a new order
app.post("/api/orders", async (req, res) => {
  try {
    console.log('Received order creation request:', JSON.stringify(req.body));

    // Set default values if missing
    const orderData = {
      customerName: req.body.customerName || 'Guest User',
      customerEmail: req.body.customerEmail || '',
      customerPhone: req.body.customerPhone || '',
      items: req.body.items || [],
      totalAmount: req.body.totalAmount || 0,
      status: req.body.status || 'Pending',
      paymentMethod: req.body.paymentMethod || 'UPI',
      notes: req.body.notes || '',
      orderDate: new Date()
    };

    // Basic validation
    if (!Array.isArray(orderData.items) || orderData.items.length === 0) {
      return res.status(400).json({ error: "Order must contain at least one item" });
    }

    // Process and validate each item
    orderData.items = orderData.items.map(item => ({
      foodItem: item.foodItem,
      foodName: item.foodName || 'Unknown Item',
      price: Number(item.price) || 0,
      quantity: Number(item.quantity) || 1,
      foodImage: item.foodImage || ''
    }));

    console.log('Processed order data:', JSON.stringify(orderData));

    // Create and save the order
    const newOrder = new Order(orderData);
    const savedOrder = await newOrder.save();

    console.log('Order created successfully:', savedOrder);
    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Error creating order:', error);

    // Provide more detailed error messages
    if (error.name === 'ValidationError') {
      // Mongoose validation error
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: errors.join(', ') });
    }

    res.status(400).json({ error: error.message });
  }
});

// Get all orders
app.get("/api/orders", async (_, res) => {
  try {
    console.log('Fetching all orders...');
    const orders = await Order.find().sort({ orderDate: -1 }); // Sort by newest first
    console.log(`Found ${orders.length} orders`);
    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ error: error.message });
  }
});

// Get a single order by ID
app.get("/api/orders/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update order status
app.patch("/api/orders/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Status is required" });

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(updatedOrder);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete an order (admin only)
app.delete("/api/orders/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) return res.status(404).json({ message: "Order not found" });
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at:`);
  console.log(`- GET/POST: http://localhost:${PORT}/api/food-items`);
  console.log(`- GET/POST: http://localhost:${PORT}/api/orders`);
});