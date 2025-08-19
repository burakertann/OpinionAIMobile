// Plan Screen Backend API Layer
import type { PlanData, PromoCodeResult, PlanAnalytics } from '../constants/plan.constants';

// API Request/Response types
export interface PlanSubscriptionRequest {
  plan_id: string;
  user_id?: string;
  promo_code?: string;
  device_info?: {
    platform: 'ios' | 'android';
    app_version: string;
  };
}

export interface PlanSubscriptionResponse {
  success: boolean;
  subscription_id?: string;
  payment_url?: string;
  error_message?: string;
}

export interface PromoCodeValidationRequest {
  code: string;
  plan_id?: string;
  user_id?: string;
}

export interface PlanListResponse {
  plans: PlanData[];
  current_plan?: string;
  available_promos?: string[];
  feature_flags: {
    show_promo_section: boolean;
    enable_free_trial: boolean;
    show_popular_badge: boolean;
  };
}

// Plan API Service (backend ready)
export class PlanAPIService {
  private static baseURL = process.env.EXPO_PUBLIC_API_URL || 'https://api.opinionai.com';
  
  // Plan listesini getir
  static async getPlans(): Promise<PlanListResponse> {
    try {
      const response = await fetch(`${this.baseURL}/plans`, {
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
      console.warn('Failed to fetch plans, using defaults:', error);
      
      // Fallback to constants
      return {
        plans: [], // Will be filled from constants
        feature_flags: {
          show_promo_section: true,
          enable_free_trial: false,
          show_popular_badge: true,
        },
      };
    }
  }
  
  // Promosyon kodu doğrula
  static async validatePromoCode(request: PromoCodeValidationRequest): Promise<PromoCodeResult> {
    try {
      const response = await fetch(`${this.baseURL}/promo/validate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify(request),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.warn('Promo code validation failed:', error);
      
      // Fallback to local validation
      const code = request.code.trim().toUpperCase();
      
      if (code === 'INDIRIM2025') {
        return {
          success: true,
          discount: { percentage: 20, amount: 10 },
          message: 'Promosyon kodu başarıyla uygulandı!',
          code,
        };
      }
      
      return {
        success: false,
        message: 'Geçersiz promosyon kodu.',
      };
    }
  }
  
  // Plan subscription başlat
  static async subscribeToPlan(request: PlanSubscriptionRequest): Promise<PlanSubscriptionResponse> {
    try {
      const response = await fetch(`${this.baseURL}/subscriptions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify(request),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.warn('Subscription failed:', error);
      
      return {
        success: false,
        error_message: 'Abonelik işlemi şu anda yapılamıyor. Lütfen daha sonra tekrar deneyin.',
      };
    }
  }
  
  // Analytics gönder
  static async trackEvent(payload: PlanAnalytics): Promise<void> {
    try {
      await fetch(`${this.baseURL}/analytics/plan`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn('Plan analytics tracking failed:', error);
    }
  }
}
