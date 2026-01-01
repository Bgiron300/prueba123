import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalendarDays, Users, Clock, MessageCircle } from 'lucide-react-native';
import { router } from 'expo-router';

import Colors from '@/constants/colors';
import { MOCK_PLAN_GROUPS } from '@/mocks/chats';



export default function MyPlansScreen() {
  const activePlans = MOCK_PLAN_GROUPS.filter((p) => p.status === 'active');
  const closedPlans = MOCK_PLAN_GROUPS.filter((p) => p.status === 'closed');

  return (
    <View style={styles.container}>
      <SafeAreaView edges={['top']} style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>Mis Planes</Text>
          <Text style={styles.subtitle}>Organiza y coordina tus grupos</Text>
        </View>

        <ScrollView
          style={styles.content}
          contentContainerStyle={styles.contentContainer}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Activos</Text>
            {activePlans.length === 0 ? (
              <View style={styles.emptyState}>
                <CalendarDays size={48} color={Colors.textTertiary} />
                <Text style={styles.emptyText}>No tienes planes activos</Text>
                <Text style={styles.emptySubtext}>
                  Descubre y únete a planes increíbles
                </Text>
              </View>
            ) : (
              activePlans.map((plan) => <PlanGroupCard key={plan.id} plan={plan} />)
            )}
          </View>

          {closedPlans.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Finalizados</Text>
              {closedPlans.map((plan) => (
                <PlanGroupCard key={plan.id} plan={plan} />
              ))}
            </View>
          )}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

function PlanGroupCard({ plan }: { plan: typeof MOCK_PLAN_GROUPS[0] }) {
  return (
    <TouchableOpacity 
      style={styles.planCard} 
      activeOpacity={0.7}
      onPress={() => router.push(`/group-chat/${plan.id}` as any)}
    >
      <View style={styles.planCardContent}>
        <View style={styles.planInfo}>
          <Text style={styles.planTitle} numberOfLines={1}>
            {plan.planTitle}
          </Text>
          <View style={styles.planMeta}>
            <Clock size={14} color={Colors.textSecondary} />
            <Text style={styles.planMetaText}>
              {new Date(plan.planDate).toLocaleDateString('es-ES', {
                day: 'numeric',
                month: 'short',
              })}
            </Text>
            <Users size={14} color={Colors.textSecondary} />
            <Text style={styles.planMetaText}>{plan.participants.length}</Text>
          </View>
          <View style={styles.locationRow}>
            <Text style={styles.locationText} numberOfLines={1}>
              {plan.planLocation}
            </Text>
          </View>
        </View>
        <View style={styles.rightSection}>
          <View
            style={[
              styles.statusBadge,
              plan.status === 'active' ? styles.statusActive : styles.statusClosed,
            ]}
          >
            <Text
              style={[
                styles.statusText,
                plan.status === 'active' ? styles.statusTextActive : styles.statusTextClosed,
              ]}
            >
              {plan.status === 'active' ? 'Activo' : 'Cerrado'}
            </Text>
          </View>
          <MessageCircle size={20} color={Colors.primary} style={styles.chatIcon} />
        </View>
      </View>
    </TouchableOpacity>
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  title: {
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
  content: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700' as const,
    color: Colors.text,
    marginBottom: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600' as const,
    color: Colors.text,
    marginTop: 16,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  planCard: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: Colors.shadowLight,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 2,
  },
  planCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planInfo: {
    flex: 1,
    marginRight: 12,
    gap: 6,
  },
  planTitle: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: Colors.text,
    marginBottom: 6,
  },
  planMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: -2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: -2,
  },
  locationText: {
    fontSize: 12,
    color: Colors.textTertiary,
  },
  planMetaText: {
    fontSize: 13,
    color: Colors.textSecondary,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusActive: {
    backgroundColor: Colors.primaryLight,
  },
  statusClosed: {
    backgroundColor: Colors.borderLight,
  },
  rightSection: {
    alignItems: 'flex-end',
    gap: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600' as const,
  },
  statusTextActive: {
    color: Colors.primaryDark,
  },
  statusTextClosed: {
    color: Colors.textSecondary,
  },
  chatIcon: {
    marginTop: 4,
  },
});
