// Cases Screen Backend API Layer
import type { CaseData, CasesAnalytics, CasesAPIResponse, CasesFilterState } from '../constants/cases.constants';

// API Request types
export interface CasesListRequest {
  user_id?: string;
  filter?: string;
  sort?: string;
  search?: string;
  limit?: number;
  offset?: number;
}

export interface CaseUpdateRequest {
  case_id: string;
  updates: {
    status?: 'active' | 'resolved' | 'archived';
    priority?: 'low' | 'medium' | 'high';
    is_important?: boolean;
    tags?: string[];
  };
}

export interface CaseDeleteRequest {
  case_id: string;
  user_id?: string;
}

// Cases API Service (backend ready)
export class CasesAPIService {
  private static baseURL = process.env.EXPO_PUBLIC_API_URL || 'https://api.opinionai.com';
  
  // Vakaları listele
  static async getCases(request: CasesListRequest = {}): Promise<CasesAPIResponse> {
    try {
      const queryParams = new URLSearchParams();
      
      if (request.filter) queryParams.append('filter', request.filter);
      if (request.sort) queryParams.append('sort', request.sort);
      if (request.search) queryParams.append('search', request.search);
      if (request.limit) queryParams.append('limit', request.limit.toString());
      if (request.offset) queryParams.append('offset', request.offset.toString());
      
      const response = await fetch(`${this.baseURL}/cases?${queryParams}`, {
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.warn('Failed to fetch cases:', error);
      
      // Fallback to empty response
      return {
        cases: [],
        total_count: 0,
        has_more: false,
        filter_counts: {
          all: 0,
          recent: 0,
          important: 0,
          archived: 0,
        },
      };
    }
  }
  
  // Vaka güncelle
  static async updateCase(request: CaseUpdateRequest): Promise<{ success: boolean; case?: CaseData }> {
    try {
      const response = await fetch(`${this.baseURL}/cases/${request.case_id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify(request.updates),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, case: data };
    } catch (error) {
      console.warn('Failed to update case:', error);
      return { success: false };
    }
  }
  
  // Vaka sil
  static async deleteCase(request: CaseDeleteRequest): Promise<{ success: boolean }> {
    try {
      const response = await fetch(`${this.baseURL}/cases/${request.case_id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      return { success: true };
    } catch (error) {
      console.warn('Failed to delete case:', error);
      return { success: false };
    }
  }
  
  // Analytics gönder
  static async trackEvent(payload: CasesAnalytics): Promise<void> {
    try {
      await fetch(`${this.baseURL}/analytics/cases`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn('Cases analytics tracking failed:', error);
    }
  }
}
