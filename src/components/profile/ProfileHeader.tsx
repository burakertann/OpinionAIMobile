import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import type { UserProfile } from '../../constants/profile.constants';

interface ProfileHeaderProps {
  userProfile: UserProfile;
  isEditing: boolean;
  onToggleEdit: () => void;
  styles: any;
}

export default function ProfileHeader({ userProfile, isEditing, onToggleEdit, styles }: ProfileHeaderProps) {
  return (
    <View style={styles.headerContainer}>
      {/* Avatar */}
      <View style={styles.avatarContainer}>
        {userProfile.avatar_url ? (
          <Image 
            source={{ uri: userProfile.avatar_url }} 
            style={styles.avatar}
          />
        ) : (
          <View style={styles.avatarPlaceholder}>
            <Text style={styles.avatarInitials}>
              {userProfile.name.split(' ').map(n => n[0]).join('').toUpperCase()}
            </Text>
          </View>
        )}
      </View>
      
      {/* User Info */}
      <View style={styles.userInfo}>
        <Text style={styles.userName}>{userProfile.name}</Text>
        <Text style={styles.userEmail}>{userProfile.email}</Text>
        <View style={styles.planBadge}>
          <Text style={styles.planText}>
            {userProfile.subscription.plan.toUpperCase()} Üye
          </Text>
        </View>
      </View>
      
      {/* Edit Button */}
      <TouchableOpacity 
        style={styles.editButton}
        onPress={onToggleEdit}
        accessibilityLabel={isEditing ? "Cancel editing" : "Edit profile"}
      >
        <Text style={styles.editButtonText}>
          {isEditing ? 'Vazgeç' : 'Düzenle'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
