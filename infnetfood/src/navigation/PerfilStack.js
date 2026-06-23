import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Perfil from "../features/perfil/Perfil";
import Configuracoes from "../features/perfil/Configuracoes";

const Stack = createNativeStackNavigator();

export default function PerfilStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Perfil"
        component={Perfil}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Configuracoes"
        component={Configuracoes}
        options={{
          headerShown: true,
          title: "",
          headerTransparent: true,
          headerBackTitleVisible: false, 
        }}
      />
    </Stack.Navigator>
  );
}
