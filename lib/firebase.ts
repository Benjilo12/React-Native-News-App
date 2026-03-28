import { initializeApp, getApps, getApp } from "firebase/app";
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBh29CzW6qEGsShPUjfB_VZeEUvp2khmHo",
  authDomain: "primenews-acc7c.firebaseapp.com",
  projectId: "primenews-acc7c",
  storageBucket: "primenews-acc7c.firebasestorage.app",
  messagingSenderId: "107063164657",
  appId: "1:107063164657:web:11f64f5c04956312c73350",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

// Firebase Auth needs a persistence layer in React Native to survive app restarts.
// We initialize Auth with AsyncStorage-backed persistence (fallback to getAuth on hot reload).
export const auth = (() => {
  try {
    return initializeAuth(app, {
      persistence: getReactNativePersistence(ReactNativeAsyncStorage),
    });
  } catch {
    return getAuth(app);
  }
})();
