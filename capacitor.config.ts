import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.jkh.app',
  appName: 'ЖКХ Система',
  webDir: 'public',
  server: {
    // В процессе разработки мы укажем здесь локальный IP для WebView,
    // например: url: 'http://192.168.1.100:3000',
    // cleartext: true
  }
};

export default config;
