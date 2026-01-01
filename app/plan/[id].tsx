import { router, useLocalSearchParams } from 'expo-router';
import { MapPin, Clock, Users, Calendar, Backpack, ArrowRight } from 'lucide-react-native';
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Pressable,
  Linking,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { MOCK_PLANS } from '@/mocks/plans';

export default function PlanDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const plan = MOCK_PLANS.find((p) => p.id === id);

  if (!plan) {
    return (
      <View style={styles.container}>
        <SafeAreaView edges={['top']} style={styles.safeArea}>
          <Text style={styles.errorText}>Plan no encontrado</Text>
        </SafeAreaView>
      </View>
    );
  }

  const openMaps = () => {
    if (!plan.locationCoords) return;

    const { lat, lng } = plan.locationCoords;
    const url = Platform.select({
      ios: `maps:0,0?q=${lat},${lng}`,
      android: `geo:0,0?q=${lat},${lng}`,
      web: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
    });

    if (url) {
      Linking.openURL(url);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: plan.image }} style={styles.headerImage} />
        
        <Pressable style={styles.backButton} onPress={() => router.back()}>
          <View style={styles.backButtonInner}>
            <Text style={styles.backButtonText}>←</Text>
          </View>
        </Pressable>

        <View style={styles.content}>
          <View style={styles.header}>
            <View style={styles.titleSection}>
              <Text style={styles.title}>{plan.title}</Text>
              <View style={styles.typeBadge}>
                <Text style={styles.typeBadgeText}>
                  {plan.type === 'official' && 'Oficial'}
                  {plan.type === 'premium' && 'Premium'}
                  {plan.type === 'creator' && 'Creador'}
                </Text>
              </View>
            </View>

            {plan.creatorName && (
              <View style={styles.creatorInfo}>
                <Image source={{ uri: plan.creatorAvatar }} style={styles.creatorAvatarLarge} />
                <View>
                  <Text style={styles.creatorLabel}>Creado por</Text>
                  <Text style={styles.creatorNameLarge}>{plan.creatorName}</Text>
                  <Text style={styles.creatorHandle}>{plan.creatorHandle}</Text>
                </View>
              </View>
            )}
          </View>

          <View style={styles.infoCards}>
            <View style={styles.infoCard}>
              <Calendar size={20} color={Colors.primary} />
              <Text style={styles.infoCardLabel}>Fecha</Text>
              <Text style={styles.infoCardValue}>
                {new Date(plan.date).toLocaleDateString('es-ES', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              </Text>
            </View>

            <View style={styles.infoCard}>
              <Clock size={20} color={Colors.secondary} />
              <Text style={styles.infoCardLabel}>Hora</Text>
              <Text style={styles.infoCardValue}>{plan.time}</Text>
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Descripción</Text>
            <Text style={styles.description}>{plan.description}</Text>
          </View>

          <TouchableOpacity style={styles.locationCard} onPress={openMaps} activeOpacity={0.7}>
            <View style={styles.locationIcon}>
              <MapPin size={20} color={Colors.accent} />
            </View>
            <View style={styles.locationInfo}>
              <Text style={styles.locationLabel}>Ubicación</Text>
              <Text style={styles.locationText}>{plan.location}</Text>
            </View>
            <ArrowRight size={20} color={Colors.textSecondary} />
          </TouchableOpacity>

          {plan.whatToBring && plan.whatToBring.length > 0 && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Backpack size={20} color={Colors.text} />
                <Text style={styles.sectionTitle}>Qué llevar</Text>
              </View>
              {plan.whatToBring.map((item, index) => (
                <View key={index} style={styles.listItem}>
                  <View style={styles.listBullet} />
                  <Text style={styles.listItemText}>{item}</Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.tagsContainer}>
            {plan.tags.map((tag) => (
              <View key={tag} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {plan.estimatedDuration && (
            <View style={styles.durationCard}>
              <Clock size={18} color={Colors.textSecondary} />
              <Text style={styles.durationText}>Duración aproximada: {plan.estimatedDuration}</Text>
            </View>
          )}
        </View>
      </ScrollView>

      <SafeAreaView edges={['bottom']} style={styles.footer}>
        <View style={styles.footerContent}>
          <View style={styles.priceSection}>
            <Text style={styles.priceLabel}>
              {plan.price === 0 ? 'Gratis' : `$${plan.price}`}
            </Text>
            {plan.pricePerPerson && plan.price > 0 && (
              <Text style={styles.priceSubtext}>por persona</Text>
            )}
          </View>
          <TouchableOpacity style={styles.joinButton} activeOpacity={0.8}>
            <Users size={20} color={Colors.surface} />
            <Text style={styles.joinButtonText}>Crear grupo</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollView: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  headerImage: {
    width: '100%',
    height: 320,
    backgroundColor: Colors.borderLight,
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
  },
  backButtonInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.overlay,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: 24,
    color: Colors.surface,
    fontWeight: '600' as const,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 120,
  },
  header: {
    marginBottom: 24,
  },
  titleSection: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  title: {
    flex: 1,
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.text,
    letterSpacing: -0.5,
    marginRight: 12,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.primary,
  },
  typeBadgeText: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.surface,
  },
  creatorInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 16,
    gap: 12,
  },
  creatorAvatarLarge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.borderLight,
  },
  creatorLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  creatorNameLarge: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  creatorHandle: {
    fontSize: 13,
    color: Colors.primary,
  },
  infoCards: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  infoCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    gap: 8,
  },
  infoCardLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  infoCardValue: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.text,
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: Colors.textSecondary,
  },
  locationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: 16,
    borderRadius: 16,
    marginBottom: 24,
    gap: 12,
  },
  locationIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: Colors.accentLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.text,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  listBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primary,
    marginTop: 8,
    marginRight: 12,
  },
  listItemText: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    lineHeight: 22,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 20,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: Colors.borderLight,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
  durationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surface,
    padding: 12,
    borderRadius: 12,
  },
  durationText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    shadowColor: Colors.shadowMedium,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 8,
  },
  footerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  priceSection: {
    flexDirection: 'column',
  },
  priceLabel: {
    fontSize: 28,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  priceSubtext: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  joinButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.accent,
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  joinButtonText: {
    fontSize: 16,
    fontWeight: '700' as const,
    color: Colors.surface,
  },
});
