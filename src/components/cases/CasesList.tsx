import React from 'react';
import { FlatList, View } from 'react-native';
import MessageCard from '../../screens/CasesScreen/MessageCard/MessageCard';
import CasesEmptyState from './CasesEmptyState';
import type { CaseData } from '../../constants/cases.constants';

interface CasesListProps {
  cases: CaseData[];
  isEmpty: boolean;
  hasNoData: boolean;
  onCasePress: (caseData: CaseData) => void;
  listConfig: {
    itemSpacing: number;
    containerPadding: number;
    showScrollIndicator: boolean;
    initialNumToRender: number;
    maxToRenderPerBatch: number;
    windowSize: number;
  };
  emptyState: {
    title: string;
    description: string;
    buttonText: string;
  };
  styles: any;
}

export default function CasesList({
  cases,
  isEmpty,
  hasNoData,
  onCasePress,
  listConfig,
  emptyState,
  styles,
}: CasesListProps) {
  
  const renderCaseItem = ({ item }: { item: CaseData }) => (
    <MessageCard
      title={item.title}
      snippet={item.snippet}
      onPress={() => onCasePress(item)}
      // Backend için ek props
      isImportant={item.isImportant}
      hasUnreadMessages={item.hasUnreadMessages}
      messageCount={item.messageCount}
      status={item.status}
      priority={item.priority}
    />
  );
  
  if (hasNoData || isEmpty) {
    return (
      <CasesEmptyState
        title={emptyState.title}
        description={emptyState.description}
        buttonText={emptyState.buttonText}
        isEmpty={isEmpty}
        hasNoData={hasNoData}
        styles={styles}
      />
    );
  }
  
  return (
    <View style={styles.listContainer}>
      <FlatList
        data={cases}
        keyExtractor={(item) => item.id}
        renderItem={renderCaseItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={listConfig.showScrollIndicator}
        initialNumToRender={listConfig.initialNumToRender}
        maxToRenderPerBatch={listConfig.maxToRenderPerBatch}
        windowSize={listConfig.windowSize}
        // Performance optimizations
        removeClippedSubviews={true}
        getItemLayout={(data, index) => ({
          length: 80, // Estimated item height
          offset: 80 * index + listConfig.itemSpacing * index,
          index,
        })}
      />
    </View>
  );
}
