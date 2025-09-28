import {Home} from '../screens/Home';
import {Services} from '../screens/Services';
import {Account} from '../screens/Account';
import {Password} from '../screens/Password';

import { createStackNavigator } from '@react-navigation/stack';
const {Navigator, Screen} = createStackNavigator();

export function StackRoutes() {
  return (
   <Navigator screenOptions={{headerShown:false}}>
    <Screen name='home' component={Home}></Screen>
    <Screen name='services' component={Services}></Screen>
    <Screen name='account' component={Account}></Screen>
    <Screen name='password' component={Password}></Screen>
   </Navigator>
  );
}