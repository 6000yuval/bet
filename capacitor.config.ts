
import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.betmates.social',
  appName: 'BetMates',
  webDir: 'www', // Directory containing your web assets
  server: {
    androidScheme: 'https'
  }
};

export default config;
