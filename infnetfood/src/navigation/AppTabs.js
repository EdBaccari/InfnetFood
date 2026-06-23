import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HomeStack from "./HomeStack";
import ProdutosStack from "./ProdutosStack";
import PedidosStack from "./PedidosStack";
import MapaStack from "./MapaStack";
import PerfilStack from "./PerfilStack";

const Tab = createBottomTabNavigator();

export default function AppTabs() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Produtos" component={ProdutosStack}/>
      <Tab.Screen name="Pedidos" component={PedidosStack} />
      <Tab.Screen name="Restaurantes" component={MapaStack}/>
      <Tab.Screen name="Perfil" component={PerfilStack}/>
    </Tab.Navigator>
  );
}
