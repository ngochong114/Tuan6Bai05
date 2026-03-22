// AppNavigator.js
import 'react-native-gesture-handler'; // PHẢI import ở đầu file (hoặc trong App.js)

import React, { useState } from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  SafeAreaView,
  Dimensions,
  StatusBar,
  Alert
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LinearGradient } from 'expo-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import FoodList from './FoodList'; // FoodList của bạn (dark theme)

const { width } = Dimensions.get('window');

const COLORS = {
  background: '#0A0A0A',
  surface: '#121212',
  surfaceAlt: '#1E1E1E',
  primary: '#FF5252',
  textPrimary: '#FFFFFF',
  textSecondary: '#B0B0B0',
  textTertiary: '#757575',
  border: '#2A2A2A',
  iconInactive: '#AAAAAA',
  error: '#F44336',
};

const SPACING = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 };

// Custom Drawer Content (giữ nguyên đẹp như trước)
const CustomDrawerContent = (props) => {
  const { navigation, state } = props;
  const currentRoute = state.routes[state.index]?.name;

  const menuItems = [
    { name: 'Home', label: 'Trang chủ', icon: 'home-outline', activeIcon: 'home' },
    { name: 'Favorites', label: 'Yêu thích', icon: 'heart-outline', activeIcon: 'heart' },
    { name: 'History', label: 'Lịch sử', icon: 'time-outline', activeIcon: 'time' },
    { name: 'Logout', label: 'Đăng xuất', icon: 'log-out-outline', activeIcon: 'log-out' },
  ];

  return (
    <LinearGradient colors={['#121212', '#0A0A0A']} style={styles.drawerContainer}>
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.drawerHeader}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>U</Text>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>User</Text>
            <Text style={styles.userEmail}>user@gmail.com</Text>
          </View>
        </View>

        {menuItems.map((item) => {
          const isActive = currentRoute === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={[styles.drawerItem, isActive && styles.drawerItemActive]}
              onPress={() => navigation.navigate(item.name)}
            >
              <Icon
                name={isActive ? item.activeIcon : item.icon}
                size={24}
                color={isActive ? COLORS.primary : COLORS.iconInactive}
                style={{ marginRight: 20 }}
              />
              <Text style={[styles.drawerLabel, isActive && { color: COLORS.primary, fontWeight: '700' }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          );
        })}

        <View style={styles.drawerFooter}>
          <Text style={styles.versionText}>FoodBank • v1.0.0</Text>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

// Login Screen (giữ nguyên, chỉ tinh chỉnh nhỏ)
const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(async () => {
      try {
        if (email === 'user@app.local' && password === '123'){
          const token = "token"
          await AsyncStorage.setItem("@jwt_token", token)
          console.log(`User ${email} logged in`)
          navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
        } else {
          Alert.alert("Login failed", "Wrong email or password!")
        }
      } catch (error) {
        console.log('Failed to login: ', error)
      }
      setLoading(false)
    }, 1200);
  };

  return (
    <LinearGradient colors={['#0A0A0A', '#1A1A1A']} style={{ flex: 1 }}>
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={{ flex: 1, justifyContent: 'center', padding: 32 }}>
        <Text style={{ color: COLORS.primary, fontSize: 48, fontWeight: '800', textAlign: 'center', marginBottom: 8 }}>
          FoodBank
        </Text>
        <Text style={{ color: COLORS.textSecondary, fontSize: 18, textAlign: 'center', marginBottom: 40 }}>
          Chào mừng trở lại!
        </Text>

        <View style={{ backgroundColor: COLORS.surfaceAlt, borderRadius: 24, padding: 24, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.4, shadowRadius: 20, elevation: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 16, marginBottom: 16, paddingHorizontal: 16 }}>
            <Icon name="mail-outline" size={22} color={COLORS.textTertiary} style={{ marginRight: 12 }} />
            <TextInput
              style={{ flex: 1, color: COLORS.textPrimary, fontSize: 16, paddingVertical: 14 }}
              placeholder="Email"
              placeholderTextColor={COLORS.textTertiary}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />
          </View>

          <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface, borderRadius: 16, marginBottom: 16, paddingHorizontal: 16 }}>
            <Icon name="lock-closed-outline" size={22} color={COLORS.textTertiary} style={{ marginRight: 12 }} />
            <TextInput
              style={{ flex: 1, color: COLORS.textPrimary, fontSize: 16, paddingVertical: 14 }}
              placeholder="Mật khẩu"
              placeholderTextColor={COLORS.textTertiary}
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={{ backgroundColor: COLORS.primary, borderRadius: 16, paddingVertical: 16, alignItems: 'center', marginTop: 16 }}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? <ActivityIndicator color="#fff" /> : <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>ĐĂNG NHẬP</Text>}
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

// History & Logout (giữ nguyên hoặc tinh chỉnh)
const HistoryScreen = () => (
  <View style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
    <Icon name="receipt-outline" size={100} color={COLORS.textTertiary} />
    <Text style={{ color: COLORS.textPrimary, fontSize: 22, marginTop: 20 }}>Chưa có món nào</Text>
  </View>
);

const Favorites = () => (
  <View style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center' }}>
    <Icon name="receipt-outline" size={100} color={COLORS.textTertiary} />
    <Text style={{ color: COLORS.textPrimary, fontSize: 22, marginTop: 20 }}>Chưa có món nào</Text>
  </View>
);

const LogoutScreen = ({ navigation }) => {
  const handleLogout = async () => {
  try {
    await AsyncStorage.removeItem("@jwt_token")
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] })
  } catch (error) {
    console.log(error)
  }
}
  return (
  <View style={{ flex: 1, backgroundColor: COLORS.background, justifyContent: 'center', alignItems: 'center', padding: 32 }}>
    <Icon name="log-out-outline" size={100} color={COLORS.primary} />
    <Text style={{ color: COLORS.textPrimary, fontSize: 26, marginTop: 20 }}>Bạn muốn đăng xuất?</Text>
    <TouchableOpacity
      style={{ backgroundColor: COLORS.error, borderRadius: 16, paddingVertical: 16, width: '80%', alignItems: 'center', marginTop: 32 }}
      onPress={handleLogout}
    >
      <Text style={{ color: '#fff', fontSize: 17, fontWeight: '700' }}>ĐĂNG XUẤT</Text>
    </TouchableOpacity>
  </View>
)}

// Drawer Navigator
const Drawer = createDrawerNavigator();

const AppNavigator = () => {
  return (
    <Drawer.Navigator
      initialRouteName="Home"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: { width: width * 0.78, backgroundColor: 'transparent' },
        drawerType: 'front',
        overlayColor: 'rgba(0,0,0,0.6)',
        headerStyle: { backgroundColor: COLORS.surface },
        headerTintColor: COLORS.textPrimary,
        headerTitleStyle: { fontWeight: '700' },
        // KHÔNG override headerLeft → RN tự render icon menu và toggle drawer
        headerShown: true, // Bật header để có icon menu
      }}
    >
      <Drawer.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
      <Drawer.Screen name="Home" component={FoodList} options={{ title: 'Trang chủ' }} />
      <Drawer.Screen name="Favorites" component={Favorites} options={{ title: 'Yêu thích' }} />
      <Drawer.Screen name="History" component={HistoryScreen} options={{ title: 'Lịch sử' }} />
      <Drawer.Screen name="Logout" component={LogoutScreen} options={{ headerShown: false }} />
    </Drawer.Navigator>
  );
};

const styles = StyleSheet.create({
  drawerContainer: { flex: 1 },
  drawerHeader: { flexDirection: 'row', alignItems: 'center', padding: 32, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  avatarContainer: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  avatarText: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  userInfo: { flex: 1 },
  userName: { color: COLORS.textPrimary, fontSize: 20, fontWeight: 'bold' },
  userEmail: { color: COLORS.textSecondary, fontSize: 14 },
  drawerItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 24, marginHorizontal: 12, borderRadius: 12 },
  drawerItemActive: { backgroundColor: `${COLORS.primary}20` },
  drawerLabel: { color: COLORS.textSecondary, fontSize: 17, fontWeight: '600' },
  drawerFooter: { padding: 32, borderTopWidth: 1, borderTopColor: COLORS.border, marginTop: 'auto' },
  versionText: { color: COLORS.textTertiary, fontSize: 13, textAlign: 'center' },
});

export default AppNavigator;