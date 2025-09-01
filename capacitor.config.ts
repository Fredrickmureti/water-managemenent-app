import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.fae818c2826c4cf6bf3b523dd7333715',
  appName: 'TenantFlow',
  webDir: 'dist',
  server: {
    url: 'https://fae818c2-826c-4cf6-bf3b-523dd7333715.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 0
    }
  }
};

export default config;