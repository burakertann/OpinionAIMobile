import React from 'react';
import { View, Text } from 'react-native';
import type { UserProfile } from '../../constants/profile.constants';

interface ProfileStatsProps {
  stats: UserProfile['stats'];
  styles: any;
}

export default function ProfileStats({ stats, styles }: ProfileStatsProps) {
  const statsData = [
    { 
      key: 'total_cases',
      label: 'Toplam Vaka',
      value: stats.total_cases.toString(),
      color: '#3B82F6',
    },
    {
      key: 'resolved_cases', 
      label: 'Çözülen',
      value: stats.resolved_cases.toString(),
      color: '#10B981',
    },
    {
      key: 'messages_sent',
      label: 'Mesaj',
      value: stats.messages_sent.toString(), 
      color: '#8B5CF6',
    },
  ];
  
  return (
    <View style={styles.statsContainer}>
      <Text style={styles.statsTitle}>İstatistikler</Text>
      
      <View style={styles.statsGrid}>
        {statsData.map((stat) => (
          <View key={stat.key} style={styles.statItem}>
            <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
              <View style={[styles.statDot, { backgroundColor: stat.color }]} />
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
      
      <Text style={styles.memberSince}>
        Üye: {new Date(stats.member_since).toLocaleDateString('tr-TR')}
      </Text>
    </View>
  );
}
