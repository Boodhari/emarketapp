import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Switch, Alert } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useAuthStore } from '@/store/useAuthStore';
import { updateProfile } from '@/api/auth';
import { signOut } from '@/api/auth';
import { COLORS } from '@/utils/constants';

export const SettingsScreen: React.FC = () => {
  const { user, logout } = useAuthStore();
  const [allowCalls, setAllowCalls] = useState(user?.profile?.allow_calls ?? true);
  const [allowWhatsApp, setAllowWhatsApp] = useState(user?.profile?.allow_whatsapp ?? true);

  const toggleCalls = async (val: boolean) => {
    setAllowCalls(val);
    await updateProfile({ allow_calls: val });
  };

  const toggleWhatsApp = async (val: boolean) => {
    setAllowWhatsApp(val);
    await updateProfile({ allow_whatsapp: val });
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: async () => { await signOut(); logout(); } },
    ]);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        <View style={styles.row}>
          <Text style={styles.rowText}>Allow phone calls</Text>
          <Switch value={allowCalls} onValueChange={toggleCalls} trackColor={{ false: COLORS.border, true: COLORS.primary }} />
        </View>
        <View style={styles.row}>
          <Text style={styles.rowText}>Allow WhatsApp messages</Text>
          <Switch value={allowWhatsApp} onValueChange={toggleWhatsApp} trackColor={{ false: COLORS.border, true: COLORS.primary }} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={styles.row} onPress={handleLogout}>
          <Text style={[styles.rowText, { color: COLORS.danger }]}>Sign Out</Text>
          <Icon name="logout" size={20} color={COLORS.danger} />
        </TouchableOpacity>
      </View>

      <Text style={styles.version}>EMarket v1.0.0</Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  section: { backgroundColor: COLORS.card, marginTop: 16, borderTopWidth: 1, borderBottomWidth: 1, borderColor: COLORS.border },
  sectionTitle: { fontSize: 13, fontWeight: '600', color: COLORS.textLight, textTransform: 'uppercase', paddingHorizontal: 16, paddingTop: 12, paddingBottom: 4 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: COLORS.border },
  rowText: { fontSize: 16, color: COLORS.text },
  version: { textAlign: 'center', color: COLORS.textLight, fontSize: 13, marginTop: 24, marginBottom: 40 },
});
