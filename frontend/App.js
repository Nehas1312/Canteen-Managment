import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { Provider as PaperProvider } from 'react-native-paper';
import { ClerkProvider } from '@clerk/clerk-expo';
import * as SecureStore from 'expo-secure-store';

import { CartProvider } from './context/CartContext';
import { ItemsProvider } from './context/ItemsContext';
import { OrderProvider } from './context/OrderContext';

import LoginScreen from './screens/LoginScreen';
import MenuScreen from './screens/MenuScreen';
import OrderScreen from './screens/OrderScreen';
import Profile from './screens/Profile';
import Payment from './screens/payment';
import OrderHistoryScreen from './screens/OrderHistoryScreen';
import ItemsScreen from './screens/ItemsScreen';
import OrderConformation from './screens/OrderConformation';
import FoodScreen from './screens/FoodScreen';
import ShoppingCart from './screens/ShoppingCart';
import AdminAccess from './screens/AdminAccess';
import PaymentOverview from './screens/PaymentOverview';
import AddEditFood from './screens/AddEditFood';
import FoodDetails from './screens/FoodDetails';
import AdminSettings from './screens/AdminSettings';
import AdminDashboard from './screens/AdminDashboard';

const tokenCache = {
  async getToken(key) {
    return await SecureStore.getItemAsync(key);
  },
  async saveToken(key, value) {
    await SecureStore.setItemAsync(key, value);
  },
  async removeToken(key) {
    await SecureStore.deleteItemAsync(key);
  },
};

const Stack = createStackNavigator();

export default function App() {
  return (
    <ClerkProvider publishableKey="pk_test_Y29vbC1yYWNlci02OC5jbGVyay5hY2NvdW50cy5kZXYk" tokenCache={tokenCache}>
      <OrderProvider>
        <ItemsProvider>
          <CartProvider>
            <PaperProvider>
              <NavigationContainer>
                <Stack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
                  <Stack.Screen name="Login" component={LoginScreen} />
                  <Stack.Screen name="Menu" component={MenuScreen} />
                  <Stack.Screen name="Order" component={OrderScreen} />
                  <Stack.Screen name="Items" component={ItemsScreen} />
                  <Stack.Screen name="OrderConformation" component={OrderConformation} />
                  <Stack.Screen name="FoodScreen" component={FoodScreen} />
                  <Stack.Screen name="ShoppingCart" component={ShoppingCart} />
                  <Stack.Screen name="AdminAccess" component={AdminAccess} />
                  <Stack.Screen name="PaymentOverview" component={PaymentOverview} />
                  <Stack.Screen name="AddEditFood" component={AddEditFood} />
                  <Stack.Screen name="FoodDetails" component={FoodDetails} />
                  <Stack.Screen name="AdminSettings" component={AdminSettings} />
                  <Stack.Screen name="AdminDashboard" component={AdminDashboard} />
                  <Stack.Screen name="OrderHistory" component={OrderHistoryScreen} />
                  <Stack.Screen name="payment" component={Payment} />
                  <Stack.Screen name="profile" component={Profile} />
                </Stack.Navigator>
              </NavigationContainer>
            </PaperProvider>
          </CartProvider>
        </ItemsProvider>
      </OrderProvider>
    </ClerkProvider>
  );
}
