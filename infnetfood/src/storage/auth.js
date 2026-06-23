import AsyncStorage from "@react-native-async-storage/async-storage";

export async function setLoggedIn(value) {
  await AsyncStorage.setItem("logged", value ? "true" : "false");
}

export async function isLoggedIn() {
  const value = await AsyncStorage.getItem("logged");
  // return value === "true";
  return true;
}

export async function logout() {
  await AsyncStorage.removeItem("logged");
}
