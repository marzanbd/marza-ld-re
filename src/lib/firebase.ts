import { initializeApp } from 'firebase/app';
import { getAnalytics, isSupported, type Analytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: 'AIzaSyBLJI6YmcuTLYlLUnTR8sIsAkJMwGYVE0s',
  authDomain: 'marza-stream.firebaseapp.com',
  projectId: 'marza-stream',
  storageBucket: 'marza-stream.firebasestorage.app',
  messagingSenderId: '819442037741',
  appId: '1:819442037741:web:88d2c6fd080bca1e136de4',
  measurementId: 'G-N5EWTNX6HM',
};

export const firebaseApp = initializeApp(firebaseConfig);

let analyticsInstance: Analytics | null = null;

export async function initFirebaseAnalytics(): Promise<Analytics | null> {
  if (analyticsInstance) return analyticsInstance;
  try {
    if (await isSupported()) {
      analyticsInstance = getAnalytics(firebaseApp);
    }
  } catch {
    // Analytics may be blocked by privacy extensions; app continues normally
  }
  return analyticsInstance;
}
