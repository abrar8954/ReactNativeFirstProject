import { View, Text,Image } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
import Feed from './Feed';
import Article from './Article';
import SideBar from './SideBar';



const Drawer = createDrawerNavigator();




const customDrawer = () => {
    return (
    //     <View>
    //         <Text>customDrawer</Text>
    //         <Text>customDrawer</Text>
    //     </View>
        <NavigationContainer>
                <Drawer.Navigator drawerContent={props=><SideBar{...props}/>}>
                    <Drawer.Screen name="Feed" component={Feed} />
                    <Drawer.Screen name="Article" component={Article} />
                    <Drawer.Screen name="Education" component={Article} />
                    <Drawer.Screen name="Policy" component={Article} />
                </Drawer.Navigator>
            </NavigationContainer>

    )
}

export default customDrawer