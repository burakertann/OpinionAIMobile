import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';
import { colors } from '../../theme/tokens';
import Chip from '../Chip';

interface CasesHeaderProps {
  title: string;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
  filterOptions: Array<{ id: string; label: string; key: string }>;
  styles: any;
}

export default function CasesHeader({
  title,
  searchQuery,
  onSearchChange,
  selectedFilter,
  onFilterChange,
  filterOptions,
  styles,
}: CasesHeaderProps) {
  return (
    <View style={styles.headerContainer}>
      {/* Title */}
      <Text style={styles.headerTitle}>{title}</Text>
      
      {/* Search Input */}
      <TextInput
        style={styles.searchInput}
        placeholder="Vaka ara..."
        placeholderTextColor={colors.textTertiary}
        value={searchQuery}
        onChangeText={onSearchChange}
        accessibilityLabel="Search cases"
      />
      
      {/* Filter Chips */}
      <View style={styles.filterChips}>
        {filterOptions.map((filter) => (
          <Chip
            key={filter.id}
            label={filter.label}
            onPress={() => onFilterChange(filter.key)}
            style={[
              styles.filterChip,
              selectedFilter === filter.key && styles.filterChipActive,
            ]}
            textStyle={[
              styles.filterChipText,
              selectedFilter === filter.key && styles.filterChipTextActive,
            ]}
          />
        ))}
      </View>
    </View>
  );
}
