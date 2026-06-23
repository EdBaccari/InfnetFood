import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { ThemeProvider } from "./src/context/ThemeContext";
import { StoreProvider } from "./src/context/StoreContext";
import HomeStack from "./src/navigation/HomeStack";
import AppTabs from "./src/navigation/AppTabs";
import { useEffect, useState } from "react";
import { isLoggedIn } from "./src/storage/auth";
import { pedirPermissao } from "./src/utils/notificacoes";

const Stack = createNativeStackNavigator();

export default function App() {

  useEffect(() => {
    pedirPermissao();
  }, []);

  const [loading, setLoading] = useState(true);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    async function loadLogin() {
      const result = await isLoggedIn();
      setLogged(result);
      setLoading(false);
    }
    loadLogin();
  }, []);

  if (loading) {
    return null;
  }

  return (
   <ThemeProvider>
    <StoreProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!logged ? (
            <Stack.Screen name="Home" component={HomeStack} />
          ) : (
            <Stack.Screen name="AppTabs" component={AppTabs} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </StoreProvider>
  </ThemeProvider>
  );
}
