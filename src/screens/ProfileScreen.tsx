import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { MainStackParamList } from '@/navigation/MainNavigator';
import { useAuthStore } from '@/store/useAuthStore';
import { signOut } from '@/api/auth';
import { changeLanguage } from '@/i18n';
import { useTranslation } from 'react-i18next';
import { COLORS } from '@/utils/constants';

type Props = { navigation: StackNavigationProp<MainStackParamList, 'ProfileTab'> };

export const ProfileScreen: React.FC<Props> = ({ navigation }) => {
  const { t, i18n } = useTranslation();
  const { user, logout } = useAuthStore();
  const [currentLang, setCurrentLang] = useState(i18n.language);

  const handleLogout = () => {
    Alert.alert(t('confirmSignOut'), '', [
      { text: t('cancel'), style: 'cancel' },
      { text: t('signOut'), style: 'destructive', onPress: async () => { await signOut(); logout(); } },
    ]);
  };

  const toggleLanguage = async () => {
    const newLang = currentLang === 'en' ? 'so' : 'en';
    await changeLanguage(newLang);
    setCurrentLang(newLang);
  };

  const menuItems = [
    { icon: 'package-variant', label: t('myListings'), onPress: () => {} },
    { icon: 'heart', label: t('favorites'), onPress: () => navigation.navigate('MainTabs', { screen: 'SavedTab' } as any) },
    { icon: 'message-text', label: t('messages'), onPress: () => navigation.navigate('MainTabs', { screen: 'ChatTab' } as any) },
    { icon: 'cog', label: t('settings'), onPress: () => navigation.navigate('Settings') },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          {user?.profile?.avatar_url ? (
            <Image source={{ uri: user.profile.avatar_url }} style={styles.avatarImg} />
          ) : (
            <Text style={styles.avatarText}>{user?.profile?.full_name?.[0] || '?'}</Text>
          )}
        </View>
        <Text style={styles.name}>{user?.profile?.full_name || 'User'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <Text style={styles.location}><Icon name="map-marker" size={14} color={COLORS.textLight} /> {user?.profile?.city || t('notSpecified')}</Text>
      </View>

      <TouchableOpacity style={styles.langBtn} onPress={toggleLanguage}>
        <Icon name="translate" size={20} color={COLORS.primary} />
        <Text style={styles.langText}>{currentLang === 'en' ? 'English' : 'Soomaali'}</Text>
        <Text style={styles.langSub}>{t('language')}</Text>
        <Icon name="chevron-right" size={20} color={COLORS.textLight} />
      </TouchableOpacity>

      <View style={styles.menu}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity key={idx} style={styles.menuItem} onPress={item.onPress}>
            <Icon name={item.icon} size={24} color={COLORS.primary} />
            <Text style={styles.menuText}>{item.label}</Text>
            <Icon name="chevron-right" size={20} color={COLORS.textLight} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>{t('signOut')}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  header: { alignItems: 'center', paddingVertical: 32, backgroundColor: COLORS.card, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  avatar: { width: 96, height: 96, borderRadius: 48, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginBottom: 12, overflow: 'hidden' },
  avatarImg: { width: '100%', height: '100%' },
  avatarText: { color: '#fff', fontSize: 36, fontWeight: '700' },
  name: { fontSize: 22, fontWeight: '700', color: COLORS.text },
  email: { fontSize: 14, color: COLORS.textLight, marginTop: 4 },
  location: { fontSize: 14, color: COLORS.textLight, marginTop: 8 },
  langBtn: { flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.card, marginTop: 16, padding: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border },
  langText: { fontSize: 16, fontWeight: '600', color: COLORS.text, marginLeft: 12, flex: 1 },
  langSub: { fontSize: 13, color: COLORS.textLight, marginRight: 8 },
  menu: { marginTop: 16, backgroundColor: COLORS.card },
  menuItem: { flexDirection: 'row', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  menuText: { flex: 1, fontSize: 16, color: COLORS.text, marginLeft: 16 },
  logoutBtn: { margin: 16, backgroundColor: COLORS.danger, padding: 16, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});
