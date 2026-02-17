import React from 'react';
import { View, Text, Button } from 'react-native';
import Layout from './Layout';

const MenuScreen = ({ navigation }) => {
  return (
    <Layout navigation={navigation}>
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Menu Screen</Text>
      <Button title="Go to Orders" onPress={() => navigation.navigate('Order')} />
    </View>
    </Layout>
  );
};

export default MenuScreen;
