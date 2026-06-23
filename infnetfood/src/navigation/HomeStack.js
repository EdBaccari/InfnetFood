import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../features/login/Home";
import Login from "../features/login/Login";

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Home" component={Home} options={{ headerShown: false }}/>
      <Stack.Screen 
        name="Login" 
        component={Login} 
        options={{
          headerShown: true,
          title: "",
          headerTransparent: true,
          headerBackTitleVisible: false, 
        }}/>
    </Stack.Navigator>
  );
}
