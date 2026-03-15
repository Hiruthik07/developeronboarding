/**
 * Application configuration
 */

export const CONFIG = {
  APP_NAME: 'Dev Onboarding',
  VERSION: '1.0.0',
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  ENVIRONMENT: import.meta.env.MODE || 'development'
};

export default CONFIG;
