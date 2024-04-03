import { View, Text } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

function HomeScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Home Screen</Text>
           
        </View>
    );
}

function DetailScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Detail Screen</Text>

        </View>
    );
}

function SearchScreen({ navigation }) {
    return (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
            <Text>Detail Screen</Text>

        </View>
    );
}

const Tab = createBottomTabNavigator();

const BottomNavigation = () => {
    return (
        // <View>
        //   <Text>BottomNavigation</Text>
        // </View>
        <NavigationContainer>
            <Tab.Navigator initialRouteName='Home' screenOptions={{headerStyle: 
                {backgroundColor: 'red'}, tabBarStyle:{backgroundColor: 'pink'}}}>
                
                <Tab.Screen name='Home' component={HomeScreen} options={{tabBarIcon: () => 
                <MaterialCommunityIcons name="home" color='blue' size={24} />
            }} />
               
                <Tab.Screen name='Email' component={DetailScreen} options={{tabBarIcon: () => 
                <MaterialCommunityIcons name="email" color='blue' size={24} />
            }} />
                <Tab.Screen name='Search' component={SearchScreen} options={{tabBarIcon: () => 
                <MaterialCommunityIcons name="magnify" color='blue' size={24} />
            }} />
            </Tab.Navigator>
        </NavigationContainer>

    )
}

export default BottomNavigation