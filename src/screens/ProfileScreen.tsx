import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import ScreenWrapper from '../components/common/ScreenWrapper';
import ProfileHeader from '../components/profile/ProfileHeader';
import ProfileStats from '../components/profile/ProfileStats';
import ProfileSections from '../components/profile/ProfileSections';
import ProfileActions from '../components/profile/ProfileActions';

// Hooks & Logic
import { useProfileLogic } from '../hooks/useProfileLogic';
import { createProfileStyles } from '../styles/profile.styles';

/**
 * ProfileScreen - User profile management
 * 
 * Modüler yapı:
 * - Logic: useProfileLogic hook
 * - Components: profile/ klasöründe  
 * - Constants: profile.constants.ts
 * - API: profile.api.ts (future)
 * 
 * Features:
 * - User info editing ✅
 * - Subscription management ✅  
 * - Preferences ✅
 * - Analytics ✅
 * - Backend ready ✅
 */
export default function ProfileScreen() {
    // Tüm profile logic'i hook'tan gelir
    const profileLogic = useProfileLogic();
    
    // Responsive styles oluştur
    const styles = useMemo(() => createProfileStyles(profileLogic.scale), [profileLogic.scale]);

    return (
        <ScreenWrapper bgColor="#FFFFFF">
            <View style={styles.container}>
                {/* Profile Header: Avatar, name, plan badge */}
                <ProfileHeader
                    userProfile={profileLogic.userProfile}
                    isEditing={profileLogic.isEditing}
                    onToggleEdit={() => profileLogic.setIsEditing(!profileLogic.isEditing)}
                    styles={styles}
                />
                
                <ScrollView 
                    style={styles.scrollContainer}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {/* Profile Stats: Cases, messages, etc. */}
                    <ProfileStats
                        stats={profileLogic.userProfile.stats}
                        styles={styles}
                    />
                    
                    {/* Profile Sections: Account, preferences, etc. */}
                    <ProfileSections
                        userProfile={profileLogic.userProfile}
                        sections={profileLogic.sections}
                        expandedSections={profileLogic.expandedSections}
                        onToggleSection={profileLogic.toggleSection}
                        onUpdateProfile={profileLogic.updateProfile}
                        onNavigateToSettings={profileLogic.navigateToSettings}
                        onNavigateToPlan={profileLogic.navigateToPlan}
                        styles={styles}
                    />
                    
                    {/* Profile Actions: Logout, delete, export */}
                    <ProfileActions
                        onLogout={profileLogic.handleLogout}
                        onDeleteAccount={profileLogic.handleDeleteAccount}
                        onExportData={profileLogic.handleExportData}
                        styles={styles}
                    />
                </ScrollView>
            </View>
        </ScreenWrapper>
    );
}