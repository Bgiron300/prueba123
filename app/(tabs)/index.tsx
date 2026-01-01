import { router } from 'expo-router';
import { Sparkles } from 'lucide-react-native';
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Pressable,
  Animated,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import Colors from '@/constants/colors';
import { MOCK_PLANS, CATEGORIES, Plan } from '@/mocks/plans';

export default function DiscoverScreen() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const filteredPlans = MOCK_PLANS.filter(
    (plan) => selectedCategory === 'Todos' || plan.category === selectedCategory
  );

  const todayPlans = filteredPlans.filter((plan) => {
    const planDate = new Date(plan.date);
    planDate.setHours(0, 0, 0, 0);
    return planDate.getTime() === today.getTime();
  }).sort((a, b) => a.time.localeCompare(b.time));

  const upcomingPlans = filteredPlans.filter((plan) => {
    const planDate = new Date(plan.date);
    planDate.setHours(0, 0, 0, 0);
    return planDate.getTime() > today.getTime();
  }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Descubre</Text>
            <Text style={styles.subtitle}>Planes únicos y verificados</Text>
          </View>
          <TouchableOpacity
            style={styles.aiButton}
            onPress={() => router.push('/ai-assistant' as any)}
            activeOpacity={0.7}
          >
            <Sparkles size={20} color={Colors.accent} />
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesContainer}
          contentContainerStyle={styles.categoriesContent}
        >
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category}
              style={[
                styles.categoryChip,
                selectedCategory === category && styles.categoryChipActive,
              ]}
              onPress={() => setSelectedCategory(category)}
              activeOpacity={0.7}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === category && styles.categoryTextActive,
                ]}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        <ScrollView
          style={styles.plansContainer}
          contentContainerStyle={styles.plansContent}
          showsVerticalScrollIndicator={false}
        >
          {todayPlans.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>Hoy</Text>
              {todayPlans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} />
              ))}
            </>
          )}

          {upcomingPlans.length > 0 && (
            <>
              <Text style={styles.sectionTitle}>{todayPlans.length > 0 ? 'Próximos' : 'Próximos planes'}</Text>
              {upcomingPlans.map((plan) => (
                <PlanCard key={plan.id} plan={plan} />
              ))}
            </>
          )}

          {todayPlans.length === 0 && upcomingPlans.length === 0 && (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No hay planes disponibles</Text>
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const getTypeBadgeColor = () => {
    switch (plan.type) {
      case 'official':
        return Colors.secondary;
      case 'premium':
        return Colors.accent;
      case 'creator':
        return Colors.primary;
      default:
        return Colors.textSecondary;
    }
  };

  const getTypeLabel = () => {
    switch (plan.type) {
      case 'official':
        return 'Oficial';
      case 'premium':
        return 'Premium';
      case 'creator':
        return 'TikTok Creators';
      default:
        return '';
    }
  };

  return (
    <Pressable
      onPress={() => router.push(`/plan/${plan.id}` as any)}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View style={[styles.planCard, { transform: [{ scale: scaleAnim }] }]}>
        <Image source={{ uri: plan.image }} style={styles.planImage} />
        <View style={styles.planImageOverlay}>
          <View style={[styles.typeBadge, { backgroundColor: getTypeBadgeColor() }]}>
            <Text style={styles.typeBadgeText}>{getTypeLabel()}</Text>
          </View>
          {plan.creatorName && (
            <View style={styles.creatorBadge}>
              <Image source={{ uri: plan.creatorAvatar }} style={styles.creatorAvatar} />
              <Text style={styles.creatorName}>{plan.creatorHandle}</Text>
            </View>
          )}
        </View>

        <View style={styles.planContent}>
          <Text style={styles.planTitle} numberOfLines={2}>
            {plan.title}
          </Text>
          <Text style={styles.planDescription} numberOfLines={2}>
            {plan.shortDescription}
          </Text>

          <View style={styles.planDetails}>
            <Text style={styles.planDate}>
              {new Date(plan.date).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
              })}
            </Text>
            <Text style={styles.planDot}>•</Text>
            <Text style={styles.planTime}>{plan.time}</Text>
          </View>

          <View style={styles.planFooter}>
            <View style={styles.priceContainer}>
              <Text style={styles.priceLabel}>
                {plan.price === 0 ? 'Gratis' : `$${plan.price}`}
              </Text>
              {plan.pricePerPerson && plan.price > 0 && (
                <Text style={styles.priceSubtext}>/persona</Text>
              )}
            </View>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{plan.category}</Text>
            </View>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  greeting: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: Colors.text,
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  aiButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.shadowMedium,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  categoriesContainer: {
    maxHeight: 50,
    marginBottom: 16,
  },
  categoriesContent: {
    paddingHorizontal: 20,
    gap: 8,
  },
  categoryChip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
  categoryTextActive: {
    color: Colors.surface,
  },
  plansContainer: {
    flex: 1,
  },
  plansContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  planCard: {
    backgroundColor: Colors.surface,
    borderRadius: 20,
    marginBottom: 20,
    shadowColor: Colors.shadowMedium,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 12,
    elevation: 5,
    overflow: 'hidden',
  },
  planImage: {
    width: '100%',
    height: 220,
    backgroundColor: Colors.borderLight,
  },
  planImageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: 12,
  },
  typeBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    shadowColor: Colors.shadowDark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  typeBadgeText: {
    fontSize: 12,
    fontWeight: '700' as const,
    color: Colors.surface,
  },
  creatorBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.overlay,
    paddingLeft: 4,
    paddingRight: 10,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 6,
  },
  creatorAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.borderLight,
  },
  creatorName: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.surface,
  },
  planContent: {
    padding: 16,
  },
  planTitle: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 6,
    letterSpacing: -0.3,
  },
  planDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  planDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  planDate: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.primary,
  },
  planDot: {
    fontSize: 13,
    color: Colors.textTertiary,
    marginHorizontal: 6,
  },
  planTime: {
    fontSize: 13,
    color: Colors.textSecondary,
  },
  planFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.borderLight,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  priceLabel: {
    fontSize: 20,
    fontWeight: '700' as const,
    color: Colors.text,
  },
  priceSubtext: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  categoryTag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: Colors.borderLight,
  },
  categoryTagText: {
    fontSize: 12,
    fontWeight: '600' as const,
    color: Colors.textSecondary,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 16,
    marginTop: 8,
    letterSpacing: -0.5,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
