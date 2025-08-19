import React, { useMemo } from 'react';
import { View, KeyboardAvoidingView, Platform, TouchableWithoutFeedback, Keyboard, ScrollView } from 'react-native';

import ScreenWrapper from '../components/common/ScreenWrapper';
import PlanHeader from '../components/plan/PlanHeader';
import PlanCardsList from '../components/plan/PlanCardsList';
import PlanPromoSection from '../components/plan/PlanPromoSection';
import PlanModals from '../components/plan/PlanModals';

// Hooks & Logic
import { usePlanLogic } from '../hooks/usePlanLogic';
import { createPlanStyles } from '../styles/plan.styles';

/**
 * PlanScreen - Subscription plan management
 * 
 * Modüler yapı:
 * - Logic: usePlanLogic hook
 * - Components: plan/ klasöründe  
 * - Constants: plan.constants.ts
 * - API: plan.api.ts
 * 
 * Backend hazır yapı ✅
 */
export default function PlanScreen() {
    // Tüm plan logic'i hook'tan gelir
    const planLogic = usePlanLogic();
    
    // Responsive styles oluştur
    const styles = useMemo(() => createPlanStyles(planLogic.scale), [planLogic.scale]);
    return (
        <ScreenWrapper bgColor="#FFFFFF">
            <KeyboardAvoidingView
                style={styles.container}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                keyboardVerticalOffset={0}
            >
                <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
                    <View style={styles.container}>
                        {/* Header: Geri butonu ve başlık */}
                        <PlanHeader 
                            onBackPress={planLogic.goBack}
                            styles={styles}
                        />
                        
                        {/* Main Content: Plan cards ve promo */}
                        <ScrollView style={styles.scrollView}>
                            <PlanCardsList
                                plans={planLogic.plans}
                                onSelectPlus={planLogic.selectPlusPlan}
                                onSelectPro={planLogic.selectProPlan}
                            />
                            
                            <PlanPromoSection
                                promoCode={planLogic.promoCode}
                                onPromoCodeChange={planLogic.setPromoCode}
                                onApplyCode={planLogic.handleApplyCode}
                                promoSection={planLogic.promoSection}
                                styles={styles}
                            />
                        </ScrollView>

                        {/* Modal'lar: Plan subscription ve bildirimler */}
                        <PlanModals
                            showPro={planLogic.showPro}
                            showPlus={planLogic.showPlus}
                            isModalVisible={planLogic.isModalVisible}
                            modalInfo={planLogic.modalInfo}
                            plans={planLogic.plans}
                            onSubscribeToPlan={planLogic.subscribeToPlan}
                            onClosePro={() => setShowPro(false)}
                            onClosePlus={() => setShowPlus(false)}
                            onCloseModal={planLogic.hideModal}
                        />
                    </View>
                </TouchableWithoutFeedback>
            </KeyboardAvoidingView>
        </ScreenWrapper>
    );
}