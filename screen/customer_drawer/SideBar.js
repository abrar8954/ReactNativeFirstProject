import { View, Text, Image } from 'react-native'
import React from 'react'
import {
    DrawerContentScrollView,
    DrawerItemList,
  } from '@react-navigation/drawer';


const SideBar = ({...props}) => {
  return (
    <DrawerContentScrollView {...props}>
        <View style={{ flex: 1 , justifyContent:'center', alignItems:'center'}}>
            <Image source={require('../../assets/diamond.png')}
            style={{height: 80, width: 80, borderRadius: 40,
            marginBottom: 10 }}
            />
           
            <Text style={{marginTop: 2}}>Ali Khan</Text>
            
        </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  )
}

export default SideBar