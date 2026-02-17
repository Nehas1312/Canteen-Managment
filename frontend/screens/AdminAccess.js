import React, { useState } from 'react';
import { StyleSheet, View, Text, Image, TextInput, TouchableOpacity } from 'react-native';

export default function App() {
  const [passwordVisible, setPasswordVisible] = useState(false); // Toggle for password visibility

  return (
    <View style={styles.container}>
      {/* Image Section */}
      <Image
      
        source={require('../assets/49.png')} // Replace with your image path
        style={styles.image}
      />

      {/* Title Section */}
      <Text style={styles.title}>Admin Access</Text>
      <Text style={styles.subtitle}>Secure Access to Admin Panel</Text>

      {/* Username Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your username"
          placeholderTextColor="#aaa"
        />
      </View>

      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Password</Text>
        <View style={styles.passwordContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            placeholderTextColor="#aaa"
            secureTextEntry={!passwordVisible}
          />
          <TouchableOpacity onPress={() => setPasswordVisible(!passwordVisible)}>
            <Text style={styles.passwordToggle}>{passwordVisible ? "👁️" : "👁️‍🗨️"}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Forgot Password */}
      <TouchableOpacity>
        <Text style={styles.forgotPassword}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* Login Button */}
      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginButtonText}>Login</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop:'10',
    backgroundColor: '#f9f9f9',
    alignItems: 'center',
    padding: 20,
    justifyContent: 'center',
  },
  image: {
    width: 250,
    height: 250,
    marginBottom: 10,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2c2c2c',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: 'black',
    fontWeight:"700",
    marginBottom: 40,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 15,
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    marginBottom: 10,
  },
  input: {
    width: '100%',
    padding: 12,
    backgroundColor: '#f3f3f3',
    borderRadius: 5,
    fontSize: 18,
    color: '#2c2c2c',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  passwordToggle: {
    position: 'absolute',
    right: 10,
    top: -9,
    color: '#888',
    fontSize: 16,
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    fontSize: 17,
    color: 'black',
    fontWeight:'bold',
    marginBottom: 20,
  },
  loginButton: {
    width: '100%',
    padding: 15,
    backgroundColor: '#4C6EF5',
    borderRadius: 5,
    alignItems: 'center',
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
