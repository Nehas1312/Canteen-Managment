import React, { useState } from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import DropDownPicker from 'react-native-dropdown-picker';

const AdminSettings = () => {
  const [currency, setCurrency] = useState('USD');
  const [language, setLanguage] = useState('English');
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(false);
  const [theme, setTheme] = useState('Light');
  const [colorScheme, setColorScheme] = useState('Default');
  const [openCurrency, setOpenCurrency] = useState(false);
  const [openLanguage, setOpenLanguage] = useState(false);
  const [openTheme, setOpenTheme] = useState(false);
  const [openColorScheme, setOpenColorScheme] = useState(false);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.header}>Admin Settings</Text>
      
      <Text style={styles.subHeader}><MaterialIcons name="settings" size={20} /> General Settings</Text>
      <Text style={styles.label}>Currency</Text>
      <DropDownPicker
        open={openCurrency}
        value={currency}
        items={[{ label: 'USD', value: 'USD' }, { label: 'EUR', value: 'EUR' }]}
        setOpen={setOpenCurrency}
        setValue={setCurrency}
        style={styles.dropdown}
      />
      
      <Text style={styles.label}>Language</Text>
      <DropDownPicker
        open={openLanguage}
        value={language}
        items={[{ label: 'English', value: 'English' }, { label: 'Spanish', value: 'Spanish' }]}
        setOpen={setOpenLanguage}
        setValue={setLanguage}
        style={styles.dropdown}
      />
      
      <Text style={styles.subHeader}><MaterialIcons name="notifications" size={20} /> Notification Preferences</Text>
      <View style={styles.switchRow}>
        <Text>Email Notifications</Text>
        <Switch value={emailNotifications} onValueChange={setEmailNotifications} />
      </View>
      <View style={styles.switchRow}>
        <Text>SMS Notifications</Text>
        <Switch value={smsNotifications} onValueChange={setSmsNotifications} />
      </View>
      <View style={styles.switchRow}>
        <Text>Push Notifications</Text>
        <Switch value={pushNotifications} onValueChange={setPushNotifications} />
      </View>
      
      <Text style={styles.subHeader}><MaterialIcons name="people" size={20} /> User Management</Text>
      <TouchableOpacity style={styles.button}><Text>Add New User</Text></TouchableOpacity>
      <TouchableOpacity style={styles.button}><Text>Manage Users</Text></TouchableOpacity>
      
      <Text style={styles.subHeader}><MaterialIcons name="palette" size={20} /> App Preferences</Text>
      <Text style={styles.label}>Theme</Text>
      <DropDownPicker
        open={openTheme}
        value={theme}
        items={[{ label: 'Light', value: 'Light' }, { label: 'Dark', value: 'Dark' }]}
        setOpen={setOpenTheme}
        setValue={setTheme}
        style={styles.dropdown}
      />
      
      <Text style={styles.label}>Color Scheme</Text>
      <DropDownPicker
        open={openColorScheme}
        value={colorScheme}
        items={[{ label: 'Default', value: 'Default' }, { label: 'Blue', value: 'Blue' }]}
        setOpen={setOpenColorScheme}
        setValue={setColorScheme}
        style={styles.dropdown}
      />
      
      <TouchableOpacity style={styles.saveButton}><Text style={styles.saveText}>Save Changes</Text></TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F9F8' },
  contentContainer: { padding: 20, paddingBottom: 50 },
  header: { fontSize: 22, fontWeight: 'bold',textAlign:'center', margintop:100, marginBottom:5 },
  subHeader: { fontSize: 18, fontWeight: 'bold', marginTop: 20, marginBottom: 10, flexDirection: 'row', alignItems: 'center' },
  label: { fontSize: 16, marginBottom: 5 },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 10 },
  button: { padding: 10, backgroundColor: '#EAEAEA', borderRadius: 5, marginBottom: 10, alignItems: 'center' },
  saveButton: { backgroundColor: '#008CFF', padding: 15, borderRadius: 5, alignItems: 'center', marginTop: 20 },
  saveText: { color: 'white', fontWeight: 'bold' },
  dropdown: { marginBottom: 10 }
});

export default AdminSettings;
