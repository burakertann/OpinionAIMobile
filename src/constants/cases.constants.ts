// Cases Screen Constants
export const CASES_CONSTANTS = {
  // Screen metadata
  SCREEN_TITLE: 'Vakalarım',
  EMPTY_STATE: {
    title: 'Henüz vaka yok',
    description: 'İlk vakanızı oluşturmak için chat ekranına gidin.',
    buttonText: 'Chat\'e Git',
  },
  
  // List configuration
  LIST_CONFIG: {
    itemSpacing: 10,
    containerPadding: 16,
    showScrollIndicator: false,
    initialNumToRender: 10,
    maxToRenderPerBatch: 5,
    windowSize: 10,
  },
  
  // Filter options (backend için hazır)
  FILTER_OPTIONS: [
    { id: 'all', label: 'Tümü', key: 'all' },
    { id: 'recent', label: 'Son 7 Gün', key: 'recent' },
    { id: 'important', label: 'Önemli', key: 'important' },
    { id: 'archived', label: 'Arşivlenen', key: 'archived' },
  ],
  
  // Sort options
  SORT_OPTIONS: [
    { id: 'recent', label: 'En Yeni', key: 'created_desc' },
    { id: 'oldest', label: 'En Eski', key: 'created_asc' },
    { id: 'alphabetical', label: 'A-Z', key: 'title_asc' },
    { id: 'priority', label: 'Öncelik', key: 'priority_desc' },
  ],
} as const;

// Backend ready types
export interface CaseData {
  id: string;
  title: string;
  snippet: string;
  lastMsg: string;
  updatedAt: number;
  createdAt: number;
  messageCount: number;
  status: 'active' | 'resolved' | 'archived';
  priority: 'low' | 'medium' | 'high';
  tags?: string[];
  isImportant?: boolean;
  hasUnreadMessages?: boolean;
}

export interface CasesFilterState {
  searchQuery: string;
  selectedFilter: string;
  selectedSort: string;
  showOnlyImportant: boolean;
  showOnlyUnread: boolean;
}

export interface CasesAnalytics {
  screen: 'cases';
  action: 'view' | 'filter' | 'sort' | 'open_case' | 'search';
  case_id?: string;
  filter_type?: string;
  sort_type?: string;
  search_query?: string;
  timestamp: number;
  user_id?: string;
}

export interface CasesAPIResponse {
  cases: CaseData[];
  total_count: number;
  has_more: boolean;
  filter_counts: {
    all: number;
    recent: number;
    important: number;
    archived: number;
  };
}
