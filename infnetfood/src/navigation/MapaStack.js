import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Mapa from "../features/restaurantes/Mapa";
import Restaurante from "../features/restaurantes/Restaurante";

const Stack = createNativeStackNavigator();

export default function MapaStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Mapa" component={Mapa} />
      <Stack.Screen name="Restaurante" component={Restaurante} />
    </Stack.Navigator>
  );
}
