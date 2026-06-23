import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Categorias from "../features/produtos/Categorias";
import Produtos from "../features/produtos/Produtos";
import DetalheProdutos from "../features/produtos/DetalheProdutos";
import CarrinhoCompra from "../features/pedidos/CarrinhoCompra";
import HeaderCarrinho from "../components/layout/HeaderCarrinho";
import Checkout from "../features/pedidos/Checkout";
import Pedidos from "../features/pedidos/Pedidos"

const Stack = createNativeStackNavigator();

export default function ProdutosStack() {
  return (
    <Stack.Navigator 
      screenOptions={({ navigation }) => ({
      headerShown: true,
      headerTitle: "",
      headerRight: () => <HeaderCarrinho navigation={navigation} />,
    })}
    >
      <Stack.Screen 
      name="Categorias" 
      component={Categorias} 
      options={{
          headerShown: true,
          title: "",
          headerTransparent: true,
          headerBackTitleVisible: false, 
        }}
      />
      <Stack.Screen 
        name="Produtos" 
        component={Produtos} 
        options={{
          headerShown: true,
          title: "",
          headerTransparent: true,
          headerBackTitleVisible: false, 
        }} />
      <Stack.Screen 
        name="DetalheProdutos" 
        component={DetalheProdutos} 
        options={{
          headerShown: true,
          title: "",
          headerTransparent: true,
          headerBackTitleVisible: false, 
        }} />
      <Stack.Screen 
        name="CarrinhoCompra" 
        component={CarrinhoCompra} 
      />
      <Stack.Screen 
        name="Checkout" 
        component={Checkout} 
      />
      <Stack.Screen 
        name="Pedidos" 
        component={Pedidos} 
      />
    </Stack.Navigator>
  );
}
