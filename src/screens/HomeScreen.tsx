import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, FlatList, RefreshControl, StyleSheet, TextInput, TouchableOpacity, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { MainStackParamList } from '@/navigation/MainNavigator';
import { ProductCard } from '@/components/ProductCard';
import { CategoryChip } from '@/components/CategoryChip';
import { Loading } from '@/components/Loading';
import { EmptyState } from '@/components/EmptyState';
import { useProducts } from '@/hooks/useProducts';
import { useProductStore } from '@/store/useProductStore';
import { addFavorite, removeFavorite, checkIsFavorite } from '@/api/favorites';
import { getCurrentLocation, getCachedLocation, UserLocation } from '@/utils/location';
import { getNearbyProducts } from '@/api/products';
import { useTranslation } from 'react-i18next';
import { COLORS, CATEGORIES } from '@/utils/constants';
import type { Product } from '@/types';

type Props = { navigation: StackNavigationProp<MainStackParamList, 'MainTabs'> };

export const HomeScreen: React.FC<Props> = ({ navigation }) => {
  const { t } = useTranslation();
  const { fetchProducts, isLoading } = useProducts();
  const { products, filters, setFilters, hasMore, page, setProducts } = useProductStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [favoritesMap, setFavoritesMap] = useState<Record<string, boolean>>({});
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [showNearby, setShowNearby] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'nearest' | 'price_low' | 'price_high'>('recent');

  useEffect(() => { 
    loadLocation();
    loadProducts(true); 
  }, []);

  const loadLocation = async () => {
    const cached = await getCachedLocation();
    if (cached) setUserLocation(cached);
  };

  const loadProducts = async (reset = false) => {
    const currentFilters = { ...filters, query: searchQuery || undefined };
    await fetchProducts(currentFilters, reset);
  };

  const handleNearbyToggle = async () => {
    if (!showNearby) {
      // Enable nearby
      if (!userLocation) {
        const loc = await getCurrentLocation();
        if (!loc) {
          Alert.alert(t('locationPermission'), '', [
            { text: t('cancel'), style: 'cancel' },
            { text: t('ok'), onPress: loadLocation },
          ]);
          return;
        }
        setUserLocation(loc);
      }
      const { data } = await getNearbyProducts(userLocation!.latitude, userLocation!.longitude);
      if (data) setProducts(data);
      setShowNearby(true);
    } else {
      // Disable nearby, reload normal
      setShowNearby(false);
      loadProducts(true);
    }
  };

  const onRefresh = () => loadProducts(true);
  const onEndReached = () => { if (hasMore && !isLoading && !showNearby) loadProducts(); };

  const onCategoryPress = (id: number | null) => {
    setSelectedCategory(id);
    setFilters({ ...filters, category_id: id || undefined });
    loadProducts(true);
  };

  const onSearch = () => { setFilters({ ...filters, query: searchQuery }); loadProducts(true); };

  const toggleFavorite = async (product: Product) => {
    const isFav = favoritesMap[product.id];
    if (isFav) { await removeFavorite(product.id); }
    else { await addFavorite(product.id); }
    setFavoritesMap({ ...favoritesMap, [product.id]: !isFav });
  };

  const handleSort = () => {
    Alert.alert(t('sortBy'), '', [
      { text: t('recent'), onPress: () => { setSortBy('recent'); loadProducts(true); } },
      { text: t('lowestPrice'), onPress: () => { setSortBy('price_low'); /* implement sorting */ } },
      { text: t('highestPrice'), onPress: () => { setSortBy('price_high'); /* implement sorting */ } },
      { text: t('cancel'), style: 'cancel' },
    ]);
  };

  const renderProduct = ({ item }: { item: Product }) => (
    <View style={{ width: '50%', padding: 4 }}>
      <ProductCard
        product={item}
        onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
        onFavorite={() => toggleFavorite(item)}
        isFavorite={favoritesMap[item.id]}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Icon name="magnify" size={20} color={COLORS.textLight} />
        <TextInput
          style={styles.searchInput}
          placeholder={t('search')}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onSubmitEditing={onSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => { setSearchQuery(''); onCategoryPress(selectedCategory); }}>
            <Icon name="close-circle" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.actionBar}>
        <TouchableOpacity style={[styles.actionBtn, showNearby && styles.actionBtnActive]} onPress={handleNearbyToggle}>
          <Icon name="map-marker" size={16} color={showNearby ? '#fff' : COLORS.primary} />
          <Text style={[styles.actionText, showNearby && styles.actionTextActive]}>{t('nearby')}</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionBtn} onPress={handleSort}>
          <Icon name="sort-variant" size={16} color={COLORS.primary} />
          <Text style={styles.actionText}>{t('sortBy')}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        data={[{ id: 0, name: t('all'), icon: 'apps' }, ...CATEGORIES]}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CategoryChip
            name={item.name}
            icon={item.icon}
            isSelected={selectedCategory === item.id || (item.id === 0 && selectedCategory === null)}
            onPress={() => onCategoryPress(item.id === 0 ? null : item.id)}
          />
        )}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
      />

      <FlatList
        data={products}
        renderItem={renderProduct}
        keyExtractor={(item) => item.id}
        numColumns={2}
        refreshControl={<RefreshControl refreshing={isLoading && page === 0} onRefresh={onRefresh} />}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        ListEmptyComponent={!isLoading ? <EmptyState icon="package-variant" title={t('noListings')} subtitle="Be the first to post something!" /> : null}
        contentContainerStyle={products.length === 0 ? { flex: 1 } : { padding: 4 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  searchBar: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, margin: 12, paddingHorizontal: 12, borderRadius: 10, borderWidth: 1, borderColor: COLORS.border },
  searchInput: { flex: 1, paddingVertical: 12, paddingHorizontal: 8, fontSize: 15 },
  actionBar: { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 8 },
  actionBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1, borderColor: COLORS.border, marginRight: 8 },
  actionBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  actionText: { fontSize: 12, color: COLORS.primary, marginLeft: 4, fontWeight: '600' },
  actionTextActive: { color: '#fff' },
  categoriesList: { paddingHorizontal: 12, paddingBottom: 8 },
});
