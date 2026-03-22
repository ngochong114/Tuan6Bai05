// FoodList.js
import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TextInput,
  TouchableOpacity,
  FlatList,
  Dimensions,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/Ionicons';

const { width } = Dimensions.get('window');

const categories = [
  { id: '1', name: 'Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
  { id: '2', name: 'Pizza', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
  { id: '3', name: 'Sushi', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500' },
  { id: '4', name: 'Pasta', image: 'https://images.unsplash.com/photo-1473093226796-0f26c7d6968c?w=500' },
  { id: '5', name: 'Dessert', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500' },
];

const allFoodItems = [
  { id: '1', name: 'Cheese Burger', price: 300.00, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
  { id: '2', name: 'Margherita Pizza', price: 300.00, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500' },
  { id: '3', name: 'Sushi Set', price: 300.00, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=500' },
  { id: '4', name: 'Spaghetti Carbonara', price: 300.00, image: 'https://images.unsplash.com/photo-1473093226796-0f26c7d6968c?w=500' },
  { id: '5', name: 'Pancakes', price: 300.00, image: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=500' },
  { id: '6', name: 'Fried Chicken', price: 300.00, image: 'https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=500' },
  { id: '7', name: 'Beef Burger', price: 350.00, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=500' },
  { id: '8', name: 'Pepperoni Pizza', price: 320.00, image: 'https://images.unsplash.com/photo-1628840042765-356cdaad3407?w=500' },
  // Bạn có thể thêm nhiều món hơn
];

const FoodList = ({ navigation }) => {
  const [searchText, setSearchText] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [filteredFoods, setFilteredFoods] = useState(allFoodItems);
  const [favorites, setFavorites] = useState([])

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const jsonValue = await AsyncStorage.getItem('@list_fav');
        if (jsonValue != null) {
          const parsed = JSON.parse(jsonValue);
          setFavorites(Array.isArray(parsed) ? parsed : []);
        }
      } catch (e) {
        console.log("Load favorites error:", e);
      }
    }
    loadFavorites()

    const checkToken = async () => {
      try {
        const token = await AsyncStorage.getItem("@jwt_token");
        if (!token) {
          navigation.navigate("Login");
        }
      } catch (err) {
        console.log(err);
      }
    };
    checkToken();
  }, [navigation])

  // Debounce logic: chờ 300ms sau khi người dùng ngừng gõ
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(timer); // cleanup để tránh leak
  }, [searchText]);

  // Lọc danh sách khi debouncedSearch thay đổi
  useEffect(() => {
    if (debouncedSearch.trim() === '') {
      setFilteredFoods(allFoodItems);
    } else {
      const lowerSearch = debouncedSearch.toLowerCase();
      const results = allFoodItems.filter(item =>
        item.name.toLowerCase().includes(lowerSearch)
      );
      setFilteredFoods(results);
    }
  }, [debouncedSearch]);

  const addFavoriteFood = async (item) => {
    try {
      const currentFav = [...favorites];
      const isAlreadyFav = currentFav.some(fav => fav.id === item.id);

      let newFavorites;
      if (isAlreadyFav) {
        newFavorites = currentFav.filter(fav => fav.id !== item.id);
        Alert.alert("Đã bỏ yêu thích", `${item.name} đã được gỡ khỏi danh sách yêu thích`);
      } else {
        newFavorites = [...currentFav, item];
        Alert.alert("Yêu thích", `${item.name} đã được thêm vào danh sách yêu thích`);
      }

      await AsyncStorage.setItem('@list_fav', JSON.stringify(newFavorites));

      setFavorites(newFavorites);

    } catch (error) {
      console.log("Lưu favorite lỗi:", error);
      Alert.alert("Lỗi", "Không thể lưu món yêu thích");
    }
  };

  const renderCategory = ({ item }) => (
    <TouchableOpacity style={styles.categoryItem}>
      <Image source={{ uri: item.image }} style={styles.categoryImage} />
      <Text style={styles.categoryText}>{item.name}</Text>
    </TouchableOpacity>
  );

  const renderFoodItem = ({ item }) => {
    const isFavorite = favorites.some(fav => fav.id === item.id)
    return (
      <View style={styles.foodCard}>
        <Image source={{ uri: item.image }} style={styles.foodImage} />
        <View style={styles.foodInfo}>
          <Text style={styles.foodName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.foodPrice}>${item.price.toFixed(2)}</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Text style={styles.addButtonText}>ADD CART</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={() => addFavoriteFood(item)}
        >
          <Icon
            name={isFavorite ? "heart" : "heart-outline"}
            size={22}
            color={isFavorite ? "#FF3B30" : "#FF6B6B"}
          />
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Different Kind of Food</Text>
      </View>
      {/* Search Bar - đã có sẵn, giờ kết nối với state */}
      <View style={styles.searchContainer}>
        <Icon name="search" size={20} color="#aaa" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Food name"
          placeholderTextColor="#aaa"
          value={searchText}
          onChangeText={setSearchText} // Kết nối input với state
          autoCapitalize="none"
          returnKeyType="search"
        />
        {searchText !== '' && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Icon name="close-circle" size={20} color="#aaa" style={styles.clearIcon} />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories - giữ nguyên */}
      <Text style={styles.sectionTitle}>Food Category</Text>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={item => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoryList}
      />

      {/* Food Grid */}
      <Text style={styles.sectionTitle}>
        {debouncedSearch ? `Results for "${debouncedSearch}"` : 'Popular Foods'}
      </Text>

      {filteredFoods.length === 0 ? (
        <View style={styles.noResults}>
          <Text style={styles.noResultsText}>No results found 😔</Text>
        </View>
      ) : (
        <FlatList
          data={filteredFoods}
          renderItem={renderFoodItem}
          keyExtractor={item => item.id}
          numColumns={2}
          columnWrapperStyle={styles.foodRow}
          contentContainerStyle={styles.foodList}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  // ... giữ nguyên các style cũ, chỉ thêm/mở rộng một số
  safeArea: { flex: 1, backgroundColor: '#0F0F0F' },
  header: {
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#1A1A1A',
    textAlign: 'center'
  },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#252525',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    textAlign: 'center'
  },
  searchIcon: { marginRight: 8 },
  searchInput: {
    flex: 1,
    color: '#fff',
    fontSize: 16,
    paddingVertical: 12,
  },
  clearIcon: { marginLeft: 8 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginLeft: 16,
    marginTop: 8,
    marginBottom: 12,
  },
  categoryList: { paddingHorizontal: 12 },
  categoryItem: { alignItems: 'center', marginHorizontal: 8 },
  categoryImage: { width: 70, height: 70, borderRadius: 35, borderWidth: 2, borderColor: '#FF6B6B' },
  categoryText: { marginTop: 8, color: '#fff', fontSize: 14 },
  foodRow: { justifyContent: 'space-between', paddingHorizontal: 12 },
  foodList: { paddingBottom: 20 },
  foodCard: {
    width: (width - 48) / 2,
    backgroundColor: '#1E1E1E',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  foodImage: { width: '100%', height: 140, resizeMode: 'cover' },
  foodInfo: { padding: 12 },
  foodName: { color: '#fff', fontSize: 15, fontWeight: '600', marginBottom: 4 },
  foodPrice: { color: '#FFAA00', fontSize: 16, fontWeight: 'bold' },
  addButton: {
    backgroundColor: '#FF5252',
    borderRadius: 20,
    paddingVertical: 8,
    margin: 12,
    alignItems: 'center',
  },
  addButtonText: { color: '#fff', fontWeight: 'bold', fontSize: 14 },
  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 6,
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 50,
  },
  noResultsText: {
    color: '#aaa',
    fontSize: 18,
    fontWeight: '500',
  },
});

export default FoodList;