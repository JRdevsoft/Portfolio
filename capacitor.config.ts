import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.web.JR-portfolio',
  appName: 'JR-portfolio',
  webDir: 'www',
  server: {
    cleartext: true,
    allowNavigation: ['https://adryaovnvageedimmbmg.supabase.co'],
  }
};

export default config;
