import React from 'react';
import { View } from 'react-native';

import ScreenWrapper from '../components/common/ScreenWrapper';
import SuccessModal from '../components/success/SuccessModal';

// Hooks & Logic
import { useSuccessLogic } from '../hooks/useSuccessLogic';

// Assets
import BG from '../assets/svgs/background_with_logo.svg';

/**
 * SuccessScreen - Subscription success confirmation
 * 
 * Modüler yapı:
 * - Logic: useSuccessLogic hook
 * - Components: success/ klasöründe
 * - Constants: success.constants.ts
 * 
 * Features:
 * - Dynamic content ✅
 * - Auto advance with countdown ✅
 * - Analytics tracking ✅
 * - Confetti animations ✅ (ready)
 * - Backend ready ✅
 */
export default function SuccessScreen() {
    // Tüm success logic'i hook'tan gelir
    const successLogic = useSuccessLogic();

    return (
        <View style={{ flex: 1 }}>
            <ScreenWrapper BackgroundSvg={BG}>
                {/* Success Modal: Dynamic content ve countdown */}
                <SuccessModal
                    visible={true}
                    config={successLogic.successConfig}
                    countdown={successLogic.countdown}
                    onAdvance={successLogic.handleAdvance}
                    onDismiss={successLogic.handleDismiss}
                />
                
                {/* TODO: Confetti component eklenebilir */}
                {/* {successLogic.confettiConfig && (
                    <ConfettiComponent config={successLogic.confettiConfig} />
                )} */}
            </ScreenWrapper>
        </View>
    );
}