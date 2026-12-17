import AsyncStorage from "@react-native-async-storage/async-storage";

const LOCAL_SESSION_KEY = "ecobreath_local_session";

export const AUTH_MODE = (process.env.EXPO_PUBLIC_AUTH_MODE || "firebase").toLowerCase();
export const LOCAL_ACCESS_PASSWORD = process.env.EXPO_PUBLIC_LOCAL_ACCESS_PASSWORD || "";

export const isAuthDisabled = AUTH_MODE === "off" || AUTH_MODE === "disabled";
export const isLocalAuthMode = AUTH_MODE === "local";

export async function setLocalSession(active: boolean) {
  if (active) {
    await AsyncStorage.setItem(LOCAL_SESSION_KEY, "1");
  } else {
    await AsyncStorage.removeItem(LOCAL_SESSION_KEY);
  }
}

export async function hasLocalSession() {
  const value = await AsyncStorage.getItem(LOCAL_SESSION_KEY);
  return value === "1";
}

export async function clearLocalSession() {
  await AsyncStorage.removeItem(LOCAL_SESSION_KEY);
}

export function canUseLocalPassword(password: string) {
  if (!LOCAL_ACCESS_PASSWORD) return false;
  return password === LOCAL_ACCESS_PASSWORD;
}
