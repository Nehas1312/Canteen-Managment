import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, Image, KeyboardAvoidingView, Platform } from 'react-native';
import { useSignUp, useSignIn, useAuth } from '@clerk/clerk-expo';
import { useNavigation } from '@react-navigation/native';

export default function LoginScreen() {
  const [activeTab, setActiveTab] = useState('Login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [pendingVerification, setPendingVerification] = useState(false);

  const navigation = useNavigation();

  const { signIn, setActive } = useSignIn();
  const { signUp } = useSignUp();
  const { isSignedIn, signOut } = useAuth();

  // Handle Registration
  const handleRegister = async () => {
    try {
      const result = await signUp.create({ emailAddress: email, password });
      await signUp.prepareEmailAddressVerification();
      setPendingVerification(true);
      Alert.alert('Check your email', 'Enter the verification code sent to your email.');
    } catch (err) {
      Alert.alert('Error', err.errors ? err.errors[0].message : 'Registration failed');
    }
  };

  // Handle Email Verification
  const handleVerifyCode = async () => {
    try {
      const result = await signUp.attemptEmailAddressVerification({ code: verificationCode });
      await setActive({ session: result.createdSessionId });
      Alert.alert('Success', 'Your email is verified. You are now logged in!');
      setPendingVerification(false);
      navigation.navigate('Items'); // Redirect after verification
    } catch (err) {
      Alert.alert('Error', err.errors ? err.errors[0].message : 'Invalid verification code');
    }
  };

  // Handle Login
  const handleLogin = async () => {
    try {
      if (isSignedIn) {
        Alert.alert('Already Logged In', 'You are already signed in.');
        navigation.navigate(email === "nehaskandiraju@gmail.com" ? 'AdminDashboard' : 'Items'); 
        return;
      }
  
      const result = await signIn.create({ identifier: email, password });
  
      if (!result.createdSessionId) {
        throw new Error('Session creation failed. Please try again.');
      }
  
      await setActive({ session: result.createdSessionId });
  
      Alert.alert('Success', 'You are logged in!');
      navigation.navigate(email === "nehaskandiraju@gmail.com" ? 'AdminDashboard' : 'Items');
  
    } catch (err) {
      Alert.alert('Error', err.errors ? err.errors[0].message : 'Login failed');
    }
  };
  

  return (
    <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={styles.container}>
      {/* App Logo */}
      <Image source={require('../assets/2.png')} style={styles.logo} />

      {/* Tab Switching */}
      <View style={styles.tabs}>
        <TouchableOpacity onPress={() => setActiveTab('Login')} style={[styles.tab, activeTab === 'Login' && styles.activeTab]}>
          <Text style={[styles.tabText, activeTab === 'Login' && styles.activeTabText]}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setActiveTab('Register')} style={[styles.tab, activeTab === 'Register' && styles.activeTab]}>
          <Text style={[styles.tabText, activeTab === 'Register' && styles.activeTabText]}>Register</Text>
        </TouchableOpacity>
      </View>

      {/* Authentication UI */}
      {pendingVerification ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter Verification Code"
            keyboardType="numeric"
            value={verificationCode}
            onChangeText={setVerificationCode}
          />
          <TouchableOpacity style={styles.button} onPress={handleVerifyCode}>
            <Text style={styles.buttonText}>Verify Code</Text>
          </TouchableOpacity>
        </>
      ) : activeTab === 'Login' ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Email"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>
        </>
      )}
    </KeyboardAvoidingView>
  );
}

// 🟢 Styles (Perfect for Mobile)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 120,
    height: 120,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  tabs: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'center',
    marginBottom: 20,
  },
  tab: {
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#007bff',
  },
  tabText: {
    fontSize: 16,
    color: '#666',
  },
  activeTabText: {
    color: '#007bff',
    fontWeight: 'bold',
  },
  input: {
    width: '100%',
    padding: 14,
    marginVertical: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    fontSize: 16,
  },
  button: {
    width: '100%',
    padding: 15,
    backgroundColor: '#007bff',
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});