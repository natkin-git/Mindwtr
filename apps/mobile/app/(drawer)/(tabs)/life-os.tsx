import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../../../contexts/language-context';
import { useThemeColors } from '@/hooks/use-theme-colors';

type LifeOsCard = {
  titleKey: string;
  descriptionKey: string;
};

const LIFE_OS_CARDS: LifeOsCard[] = [
  { titleKey: 'lifeOs.lifeAreas.title', descriptionKey: 'lifeOs.lifeAreas.description' },
  { titleKey: 'lifeOs.researchProgrammes.title', descriptionKey: 'lifeOs.researchProgrammes.description' },
  { titleKey: 'lifeOs.yearlyGoals.title', descriptionKey: 'lifeOs.yearlyGoals.description' },
  { titleKey: 'lifeOs.stalledProjects.title', descriptionKey: 'lifeOs.stalledProjects.description' },
];

export default function LifeOsScreen() {
  const tc = useThemeColors();
  const { t } = useLanguage();
  const cards = useMemo(
    () => LIFE_OS_CARDS.map((card) => ({
      title: t(card.titleKey),
      description: t(card.descriptionKey),
    })),
    [t],
  );

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: tc.bg }]}
      contentContainerStyle={styles.content}
    >
      {cards.map((card) => (
        <View
          key={card.title}
          style={[styles.card, { backgroundColor: tc.cardBg, borderColor: tc.border }]}
        >
          <Text style={[styles.cardTitle, { color: tc.text }]}>{card.title}</Text>
          <Text style={[styles.cardDescription, { color: tc.secondaryText }]}>{card.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    gap: 12,
  },
  card: {
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    lineHeight: 20,
  },
});
