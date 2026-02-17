import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { useRoute } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const Footer = ({ navigation, isAdmin }) => {
  const route = useRoute();
  const [activeTab, setActiveTab] = useState('Menu');

  useEffect(() => {
    setActiveTab(route.name);
  }, [route]);

  const isActive = (tabName) => activeTab === tabName;

  return (
    <View style={styles.footer}>
      {!isAdmin && (
        <>
          <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Items')}>
            <Icon name="receipt-outline" size={24} color={isActive('Orders') ? '#e53935' : '#777'} />
            <Text style={[styles.footerText, isActive('Orders') && styles.activeText]}>Orders</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('ShoppingCart')}>
            <Icon name="cart-outline" size={24} color={isActive('Cart') ? '#e53935' : '#777'} />
            <Text style={[styles.footerText, isActive('Cart') && styles.activeText]}>Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('payment')}>
            <Icon name="card-outline" size={24} color={isActive('Payment') ? '#e53935' : '#777'} />
            <Text style={[styles.footerText, isActive('Payment') && styles.activeText]}>Payment</Text>
          </TouchableOpacity>
        </>
      )}

      {isAdmin && (
        <>
          <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('AdminDashboard')}>
            <Icon name="analytics-outline" size={24} color={isActive('AdminDashboard') ? '#e53935' : '#777'} />
            <Text style={[styles.footerText, isActive('AdminDashboard') && styles.activeText]}>Dashboard</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('AdminSettings')}>
            <Icon name="settings-outline" size={24} color={isActive('AdminSettings') ? '#e53935' : '#777'} />
            <Text style={[styles.footerText, isActive('AdminSettings') && styles.activeText]}>Settings</Text>
          </TouchableOpacity>
        </>
      )}

      <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('profile')}>
        <Icon name="person-outline" size={24} color={isActive('Profile') ? '#e53935' : '#777'} />
        <Text style={[styles.footerText, isActive('Profile') && styles.activeText]}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
};

const Layout = ({ children = null, navigation = {} }) => {
  const isAdmin = false; // Replace with logic to determine role

  return (
    <View style={styles.container}>
      <View style={styles.content}>{children}</View>
      <Footer navigation={navigation} isAdmin={isAdmin} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 30,
    backgroundColor: '#f9fafb',
  },
  content: {
    flex: 1,
    paddingBottom: 90,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: 80,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 10,
  },
  footerItem: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    color: '#777',
    fontSize: 13,
    marginTop: 4,
    textAlign: 'center',
  },
  activeText: {
    color: '#e53935',
    fontWeight: 'bold',
  },
});

export default Layout;
