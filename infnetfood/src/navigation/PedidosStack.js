import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Pedidos from "../features/pedidos/Pedidos"

const Stack = createNativeStackNavigator();

export default function PedidosStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Pedidos" component={Pedidos} />
    </Stack.Navigator>
  );
}
