import React from 'react';
import ModalPopUp from '../ModalPopUp/ModalPopUp';
import BaseModal from '../../screens/BasicModal';
import type { PlanData } from '../../constants/plan.constants';

interface PlanModalsProps {
  showPro: boolean;
  showPlus: boolean;
  isModalVisible: boolean;
  modalInfo: {
    variant: 'success' | 'warning' | 'error';
    title: string;
    message: string;
  };
  plans: PlanData[];
  onSubscribeToPlan: (planType: 'plus' | 'pro') => void;
  onClosePro: () => void;
  onClosePlus: () => void;
  onCloseModal: () => void;
}

export default function PlanModals({
  showPro,
  showPlus,
  isModalVisible,
  modalInfo,
  plans,
  onSubscribeToPlan,
  onClosePro,
  onClosePlus,
  onCloseModal,
}: PlanModalsProps) {
  const proPlan = plans.find(p => p.id === 'pro');
  const plusPlan = plans.find(p => p.id === 'plus');
  
  return (
    <>
      {/* Pro Plan Modal */}
      {proPlan && (
        <ModalPopUp
          visible={showPro}
          title={proPlan.modalTitle || proPlan.title}
          primaryLabel={proPlan.modalCTA || proPlan.ctaLabel}
          features={proPlan.features}
          onPrimary={() => onSubscribeToPlan('pro')}
          onClose={onClosePro}
          backdropClosable
        />
      )}
      
      {/* Plus Plan Modal */}
      {plusPlan && (
        <ModalPopUp
          visible={showPlus}
          title={plusPlan.modalTitle || plusPlan.title}
          primaryLabel={plusPlan.modalCTA || plusPlan.ctaLabel}
          features={plusPlan.features}
          onPrimary={() => onSubscribeToPlan('plus')}
          onClose={onClosePlus}
          backdropClosable
        />
      )}
      
      {/* Base Modal for notifications */}
      <BaseModal
        visible={isModalVisible}
        onClose={onCloseModal}
        variant={modalInfo.variant}
        title={modalInfo.title}
        message={modalInfo.message}
      />
    </>
  );
}
