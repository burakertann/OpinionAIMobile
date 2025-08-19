// Welcome Screen Backend API Layer
import { WELCOME_BACKEND_MODEL } from '../constants/welcome.constants';

// API Endpoint yapıları (backend team için hazır)
export interface WelcomeAnalyticsPayload {
  event_type: 'chip_click' | 'message_input' | 'navigation' | 'screen_view';
  screen: 'welcome';
  timestamp: number;
  user_id?: string;
  session_id?: string;
  metadata: {
    chip_label?: string;
    message_length?: number;
    navigation_target?: string;
    device_info?: {
      width: number;
      height: number;
      platform: 'ios' | 'android';
    };
  };
}

export interface WelcomeContentResponse {
  chips: Array<{
    id: string;
    label: string;
    category: 'header' | 'footer';
    enabled: boolean;
    priority: number;
    analytics_key?: string;
  }>;
  banner_segments: Array<{
    id: string;
    text: string;
    underline?: boolean;
    url?: string;
    tracking_id?: string;
  }>;
  gradient_texts: Array<{
    id: string;
    text: string;
    style_config: object;
  }>;
  feature_flags: {
    show_chips: boolean;
    show_input: boolean;
    show_banner: boolean;
    enable_analytics: boolean;
  };
}

// API Service sınıfı (backend ready)
export class WelcomeAPIService {
  private static baseURL = process.env.EXPO_PUBLIC_API_URL || 'https://api.opinionai.com';
  
  // Analytics gönderme
  static async trackEvent(payload: WelcomeAnalyticsPayload): Promise<void> {
    try {
      await fetch(`${this.baseURL}/analytics/track`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify(payload),
      });
    } catch (error) {
      console.warn('Analytics tracking failed:', error);
    }
  }
  
  // Dynamic content çekme
  static async getWelcomeContent(): Promise<WelcomeContentResponse> {
    try {
      const response = await fetch(`${this.baseURL}/welcome/content`, {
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
      console.warn('Failed to fetch welcome content, using defaults:', error);
      
      // Fallback to local data
      return {
        chips: WELCOME_BACKEND_MODEL.chips,
        banner_segments: WELCOME_BACKEND_MODEL.bannerSegments,
        gradient_texts: WELCOME_BACKEND_MODEL.gradientTexts,
        feature_flags: {
          show_chips: true,
          show_input: true,
          show_banner: true,
          enable_analytics: true,
        },
      };
    }
  }
  
  // Message gönderme (future için)
  static async sendWelcomeMessage(message: string): Promise<{ success: boolean; response?: string }> {
    try {
      const response = await fetch(`${this.baseURL}/chat/welcome-message`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-App-Version': '1.0.0',
        },
        body: JSON.stringify({ 
          message: message.trim(),
          timestamp: Date.now(),
          source: 'welcome_screen',
        }),
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const data = await response.json();
      return { success: true, response: data.reply };
    } catch (error) {
      console.warn('Welcome message send failed:', error);
      return { success: false };
    }
  }
}

// Mock data for development
export const MOCK_WELCOME_CONTENT: WelcomeContentResponse = {
  chips: WELCOME_BACKEND_MODEL.chips,
  banner_segments: WELCOME_BACKEND_MODEL.bannerSegments,
  gradient_texts: WELCOME_BACKEND_MODEL.gradientTexts,
  feature_flags: {
    show_chips: true,
    show_input: true,
    show_banner: true,
    enable_analytics: __DEV__, // Development'ta analytics aktif
  },
};
