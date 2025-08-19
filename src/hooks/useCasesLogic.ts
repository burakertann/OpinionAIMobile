import { useState, useCallback, useMemo } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useConversations } from '../chat/ConversationsContext';
import { useUnifiedScale } from '../utils/useUnifiedScale';
import { CASES_CONSTANTS, type CaseData, type CasesFilterState, type CasesAnalytics } from '../constants/cases.constants';

export function useCasesLogic() {
  const { conversationList, setActiveConvId } = useConversations();
  const navigation = useNavigation<any>();
  const scale = useUnifiedScale();
  
  // Filter ve search state
  const [filterState, setFilterState] = useState<CasesFilterState>({
    searchQuery: '',
    selectedFilter: 'all',
    selectedSort: 'recent',
    showOnlyImportant: false,
    showOnlyUnread: false,
  });
  
  // Case selection handler
  const handleCasePress = useCallback((caseData: CaseData) => {
    // Analytics tracking
    trackAnalytics({
      action: 'open_case',
      case_id: caseData.id,
    });
    
    // Update active conversation
    setActiveConvId(caseData.id);
    
    // Navigate to chat
    const tabs = navigation.getParent();
    tabs?.navigate('ChatTab', {
      params: { openConvId: caseData.id },
      merge: true,
    });
  }, [navigation, setActiveConvId]);
  
  // Filter handlers
  const updateFilter = useCallback((filterKey: string) => {
    setFilterState(prev => ({ ...prev, selectedFilter: filterKey }));
    trackAnalytics({ action: 'filter', filter_type: filterKey });
  }, []);
  
  const updateSort = useCallback((sortKey: string) => {
    setFilterState(prev => ({ ...prev, selectedSort: sortKey }));
    trackAnalytics({ action: 'sort', sort_type: sortKey });
  }, []);
  
  const updateSearch = useCallback((query: string) => {
    setFilterState(prev => ({ ...prev, searchQuery: query }));
    if (query.length > 2) {
      trackAnalytics({ action: 'search', search_query: query });
    }
  }, []);
  
  // Data transformation: ConversationMeta -> CaseData
  const casesData = useMemo((): CaseData[] => {
    return conversationList.map((conv) => ({
      id: conv.id,
      title: conv.title,
      snippet: conv.lastMsg,
      lastMsg: conv.lastMsg,
      updatedAt: conv.updatedAt,
      createdAt: conv.updatedAt, // Aynı value için
      messageCount: 1, // TODO: gerçek message count
      status: 'active' as const,
      priority: 'medium' as const,
      isImportant: false,
      hasUnreadMessages: false,
    }));
  }, [conversationList]);
  
  // Filtered ve sorted data
  const filteredCases = useMemo(() => {
    let filtered = casesData;
    
    // Search filter
    if (filterState.searchQuery.length > 0) {
      const query = filterState.searchQuery.toLowerCase();
      filtered = filtered.filter(
        item => 
          item.title.toLowerCase().includes(query) ||
          item.snippet.toLowerCase().includes(query)
      );
    }
    
    // Status filter
    switch (filterState.selectedFilter) {
      case 'recent':
        const sevenDaysAgo = Date.now() - (7 * 24 * 60 * 60 * 1000);
        filtered = filtered.filter(item => item.updatedAt > sevenDaysAgo);
        break;
      case 'important':
        filtered = filtered.filter(item => item.isImportant);
        break;
      case 'archived':
        filtered = filtered.filter(item => item.status === 'archived');
        break;
      // 'all' için filtreleme yok
    }
    
    // Additional filters
    if (filterState.showOnlyImportant) {
      filtered = filtered.filter(item => item.isImportant);
    }
    
    if (filterState.showOnlyUnread) {
      filtered = filtered.filter(item => item.hasUnreadMessages);
    }
    
    // Sorting
    switch (filterState.selectedSort) {
      case 'created_desc':
        filtered.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'created_asc':
        filtered.sort((a, b) => a.createdAt - b.createdAt);
        break;
      case 'title_asc':
        filtered.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'priority_desc':
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        filtered.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
        break;
      default: // 'recent'
        filtered.sort((a, b) => b.updatedAt - a.updatedAt);
    }
    
    return filtered;
  }, [casesData, filterState]);
  
  // Analytics tracking
  const trackAnalytics = useCallback((data: Partial<CasesAnalytics>) => {
    const analyticsPayload: CasesAnalytics = {
      screen: 'cases',
      action: 'view',
      timestamp: Date.now(),
      ...data,
    };
    
    console.log('Cases Analytics:', analyticsPayload);
    
    // TODO: Backend'e gönder
    // CasesAPIService.trackEvent(analyticsPayload);
  }, []);
  
  // Empty state check
  const isEmpty = filteredCases.length === 0;
  const hasNoData = casesData.length === 0;
  
  // Screen view analytics
  useMemo(() => {
    trackAnalytics({ action: 'view' });
  }, [trackAnalytics]);
  
  return {
    // Data
    cases: filteredCases,
    isEmpty,
    hasNoData,
    filterState,
    
    // Handlers
    handleCasePress,
    updateFilter,
    updateSort,
    updateSearch,
    
    // Config
    filterOptions: CASES_CONSTANTS.FILTER_OPTIONS,
    sortOptions: CASES_CONSTANTS.SORT_OPTIONS,
    listConfig: CASES_CONSTANTS.LIST_CONFIG,
    emptyState: CASES_CONSTANTS.EMPTY_STATE,
    
    // Utils
    scale,
    trackAnalytics,
  };
}
