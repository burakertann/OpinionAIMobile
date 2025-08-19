import React from 'react';
import { View } from 'react-native';
import Card from '../common/Card';
import type { PlanData } from '../../constants/plan.constants';

interface PlanCardsListProps {
  plans: PlanData[];
  onSelectPlus: () => void;
  onSelectPro: () => void;
}

export default function PlanCardsList({ plans, onSelectPlus, onSelectPro }: PlanCardsListProps) {
  const handlePlanPress = (planId: string) => {
    switch (planId) {
      case 'plus':
        onSelectPlus();
        break;
      case 'pro':
        onSelectPro();
        break;
      default:
        // Free plan veya diğer planlar için özel handler
        console.log(`Plan selected: ${planId}`);
    }
  };
  
  return (
    <View>
      {plans.map((plan) => (
        <Card
          key={plan.id}
          title={plan.title}
          price={plan.price}
          features={plan.features}
          badFeatures={plan.excludedFeatures}
          ctaLabel={plan.ctaLabel}
          buttonVariant={plan.buttonVariant}
          onPress={plan.isCurrentPlan ? undefined : () => handlePlanPress(plan.id)}
        />
      ))}
    </View>
  );
}
