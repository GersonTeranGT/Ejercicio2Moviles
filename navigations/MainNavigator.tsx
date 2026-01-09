import { createStackNavigator } from '@react-navigation/stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import WelcomeScreen from '../screens/WelcomeScreen';
import FormularioScreen from '../screens/FormularioScreen';
import MusicaScreen from '../screens/MusicaScreen';
import PeliculasScreen from '../screens/PeliculasScreen';
import JuegosScreen from '../screens/JuegosScreen';

const Top = createMaterialTopTabNavigator();
const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();
//options={{ headerShown: false }} para quitar el header
function MyStack(){
    return(

    <Stack.Navigator 
    screenOptions={{headerShown:false}}
    initialRouteName='Drawer'
    >
        <Stack.Screen name='Welcome' component={WelcomeScreen} />
        <Stack.Screen name='Drawer' component={MyDrawer}/>
    </Stack.Navigator>
    )
    
}

function MyDrawer(){
    return(

        <Drawer.Navigator initialRouteName='Multimedia'>
            <Drawer.Screen name='Formulario' component={FormularioScreen} />
            <Drawer.Screen name='Multimedia' component={MyTop}/>
        </Drawer.Navigator>
    )
}

function MyTop(){
return(

    <Top.Navigator>
        <Top.Screen name='Pelicula' component={PeliculasScreen} />
        <Top.Screen name='Juegos' component={JuegosScreen}/>
        <Top.Screen name='Musica' component={MusicaScreen}/>
    </Top.Navigator>
)

}

export default function MainNavigator(){
    return(
        <NavigationContainer>
            <MyStack/>
        </NavigationContainer>
    )
}