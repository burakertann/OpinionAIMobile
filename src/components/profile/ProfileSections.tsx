import React from 'react';
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import { colors } from '../../theme/tokens';
import type { UserProfile } from '../../constants/profile.constants';

interface ProfileSectionsProps {
  userProfile: UserProfile;
  sections: any[];
  expandedSections: string[];
  onToggleSection: (sectionId: string) => void;
  onUpdateProfile: (field: string, value: any) => void;
  onNavigateToSettings: () => void;
  onNavigateToPlan: () => void;
  styles: any;
}

export default function ProfileSections({
  userProfile,
  sections,
  expandedSections,
  onToggleSection,
  onUpdateProfile,
  onNavigateToSettings,
  onNavigateToPlan,
  styles,
}: ProfileSectionsProps) {
  
  const handleItemPress = (sectionId: string, itemId: string, itemType: string) => {
    switch (itemType) {
      case 'action':
        if (sectionId === 'subscription' && itemId === 'upgrade') {
          onNavigateToPlan();
        } else if (sectionId === 'preferences') {
          onNavigateToSettings();
        }
        break;
      case 'toggle':
        const currentValue = getFieldValue(itemId);
        onUpdateProfile(`preferences.${itemId}`, !currentValue);
        break;
    }
  };
  
  const getFieldValue = (fieldId: string): any => {
    switch (fieldId) {
      case 'notifications':
        return userProfile.preferences.notifications_enabled;
      case 'dark_mode':
        return userProfile.preferences.dark_mode_enabled;
      case 'current_plan':
        return userProfile.subscription.plan.toUpperCase();
      case 'expires_at':
        return userProfile.subscription.expires_at || 'Süresiz';
      default:
        return (userProfile as any)[fieldId] || '';
    }
  };
  
  return (
    <View style={styles.sectionsContainer}>
      {sections.map((section) => {
        const isExpanded = expandedSections.includes(section.id);
        
        return (
          <View key={section.id} style={styles.section}>
            {/* Section Header */}
            <TouchableOpacity
              style={styles.sectionHeader}
              onPress={() => onToggleSection(section.id)}
            >
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionChevron}>
                {isExpanded ? '▼' : '▶'}
              </Text>
            </TouchableOpacity>
            
            {/* Section Items */}
            {isExpanded && (
              <View style={styles.sectionItems}>
                {section.items.map((item: any) => (
                  <View key={item.id} style={styles.sectionItem}>
                    <View style={styles.itemLeft}>
                      <Text style={styles.itemLabel}>{item.label}</Text>
                      {item.type === 'display' && (
                        <Text style={styles.itemValue}>
                          {getFieldValue(item.id)}
                        </Text>
                      )}
                    </View>
                    
                    <View style={styles.itemRight}>
                      {item.type === 'toggle' && (
                        <Switch
                          value={getFieldValue(item.id)}
                          onValueChange={(value) => 
                            handleItemPress(section.id, item.id, item.type)
                          }
                          trackColor={{ 
                            false: colors.grayBg, 
                            true: colors.brand + '40' 
                          }}
                          thumbColor={getFieldValue(item.id) ? colors.brand : colors.white}
                        />
                      )}
                      
                      {item.type === 'action' && (
                        <TouchableOpacity
                          onPress={() => handleItemPress(section.id, item.id, item.type)}
                          style={styles.actionButton}
                        >
                          <Text style={styles.actionButtonText}>▶</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  </View>
                ))}
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
}
