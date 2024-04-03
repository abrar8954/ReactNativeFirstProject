
import React, { useState } from 'react';
import { Text, View, StyleSheet, Image, TextInput, Button, ToastAndroid } from 'react-native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { NavigationContainer } from '@react-navigation/native';
// import Feed from './screen/Feed';
// import Article from './screen/Article';
import customDrawer from './screen/customer_drawer/customDrawer';



// export default function App() {

//     return (
//         // <>
//             <View>

//                 <Text style = {{fontSize:50}}>llllllllll</Text>
//             </View>
//         // </>
//     );
// }


// function Feed() {
//     return (
//         <View style={{ flex: 1,  justifyContent: 'center', alignItems: 'center' }}>
//             <Text>Feed Screen</Text>


//         </View>
//     );
// }

// function Article() {
//     return (
//         <View style={{ flex: 1,  justifyContent: 'center', alignItems: 'center' }}>
//             <Text>Feed Screen</Text>


//         </View>
//     );
// }

const Drawer = createDrawerNavigator();

export default class classComponentDemo extends React.Component {


    render() {

        return (
            <View>
                {/* <Text>jjjj</Text>
                <Text>\pppppp</Text> */}
        
                </View>
            // <NavigationContainer>
            //     <Drawer.Navigator>
            //         <Drawer.Screen name="Feed" component={Feed} />
            //         <Drawer.Screen name="Article" component={Article} />
            //     </Drawer.Navigator>
            // </NavigationContainer>


        )


    }
}








// const Name = (props) => {
//   return (
//     <View>
//       <Text style={{ fontSize: 28 }}>{props.name}</Text>
//     </View>
//   )
// }

//   const [text, settext] = useState("")
//   const [num, setnum] = useState(null)
//   // var a;
//   function textFun() {
//     var N1 = text;
//     return N1
//   }

//   function numFun() {
//     var N2 = num;
//     return N2
//   }

//   function sum() {
//     var N1 = text;
//     var N2 = num;
//     sum =Number(N1) + Number(N2);
//     return sum;
//   }


//       {/*  <View > */}
//       {/* <Name name= "ali" /> */}
//       {/* <Text onPress={()=> {console.log("Text Clicked")}}> Start kklkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk
//         sssssssssssssssssssssssssssssssssssss
//         sssssssssssssssssssscffffffffffffffffffffffff
//         ffffffffffffffffffffffffffff End
//       </Text> */}

//       {/* <Text style={styles.container} > wowww</Text> */}

//       {/* <Image source={require('./assets/favicon.png')}
//       style={{width: 60, height: 60 }} /> */}

//       {/* <TextInput
//       style={styles.inputStyle}
//       placeholder="Write yourself" */}
//       {/* /> */}

//       {/* </View> */}
//     


//         {/* <TextInput
//           style={styles.inputStyle}
//           placeholder="Write yourself"
//           value={text}
//           onPress={text}
//           onChangeText={settext}

//         />

//         <TextInput
//           style={styles.inputStyle}
//           placeholder="Write yourself"
//           value={num}
//           keyboardType='numeric'
//           onChangeText={setnum}
//         /> */}

//         {/* console.log(a) */}
//         {/* console.log(num) */}


{/* <TextInput
//           style={styles.inputStyle}
//           placeholder="Write yourself"
//           value={text}
//           onPress={text}
//           onChangeText={settext}
//           keyboardType='numeric'
//         /> */}

{/* //         <TextInput
//           style={styles.inputStyle}
//           placeholder="Write yourself"
//           value={num}
//           keyboardType='numeric'
//           onChangeText={setnum}
//         /> */}
{/* //         <Text>{textFun() + "   " + numFun()}</Text> */ }
{/* //         <Text>{sum()}</Text> */ }






// const styles = StyleSheet.create({
//   container: {
//     fontSize: 28,
//     paddingTop: 50,
//     fontWeight: 'bold',
//   },

//   inputStyle: {
//     borderWidth: 1,
//     height: 40,
//     margin: 12,
//     padding: 10,
//     marginTop: 60
//   }
// })


{/* <Text style={{ fontSize: 50 }}>Hello man</Text> */ }
{/* <TextInput style={{
                    borderWidth: 1,
                    height: 40,
                    margin: 12,
                    padding: 10,
                    marginTop: 60
                }} keyboardType="numeric" onChangeText={(e) => { this.setState({ data1: e }) }}> </TextInput> */}

{/* <TextInput style={{
                    borderWidth: 1,
                    height: 40,
                    margin: 12,
                    padding: 10,
                    marginTop: 60
                }} keyboardType="numeric" onChangeText={(e) => { this.setState({ data2: e }) }}> </TextInput> */}

{/* <Text>{this.state.data1}</Text>
                <Text>{this.state.data2}</Text>
                <Text>{this.sum()}</Text> */}
{/* <Button title="Click it" onPress={()=>{this.setState({data:"Neww State"})}}/> */ }



//     <View style={{ flex: 1, backgroundColor: 'green' }}>

//     <View style={{ flex: 1, backgroundColor: 'orange' }}>
//         <Text style={{fontSize: 50, color:'red'}}>kkllkklk</Text>
//     </View>

//     <View style={{ flex: 1, backgroundColor: 'brown' }}>
//         <Text style={{fontSize: 50, color:'red'}}>kkllkklk</Text>
//     </View>
// </View>

// constructor(props) {
//     super(props);
//     this.state = {
//         data1: 1,
//         data2: 2

//     };

// }

// sum = () => {
//     var num1 = this.state.data1;
//     var num2 = this.state.data2;
//     var sum = Number(num1) + Number(num2);
//     return sum;
// }

// sum() {
//     var num1 = this.state.data1;
//     var num2 = this.state.data2;
//     var sum = Number(num1) + Number(num2);
//     return sum;
// }


{/* <TextInput placeholder='Enter Email' 
               style={{borderWidth: 1, padding: 5, height: 50, margin: 20, marginTop: 60}}></TextInput>
               
               <TextInput placeholder='Enter Password' 
               style={{borderWidth: 1, padding: 5, height: 50, margin: 20, marginTop: 20}}></TextInput>

               <TextInput placeholder='Enter City' 
               style={{borderWidth: 1, padding: 5, height: 50, margin: 20, marginTop: 20}}></TextInput>

               <Button title='SUBMIT' onPress={()=>{ToastAndroid.show("Submitted...", ToastAndroid.SHORT)}}/> */}




// function HomeScreen({ navigation }) {
//     return (
//         <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//             <Text>Home Screen</Text>
//             <Button
//                 title="Go to Details"
//                 onPress={() => navigation.navigate("Detail")} />
//         </View>
//     );
// }

// function DetailScreen({ navigation }) {
//     return (
//         <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//             <Text>Detail Screen</Text>

//         </View>
//     );
// }

// const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();


// <NavigationContainer>
//     {/* <Stack.Navigator>
//   <Stack.Screen name="Home" component={HomeScreen} />
//   <Stack.Screen name="Detail" component={DetailScreen} />
// </Stack.Navigator> */}

//     <Tab.Navigator>
//         <Tab.Screen name="Home" component={HomeScreen} />
//         <Tab.Screen name="Detail" component={DetailScreen} />
//     </Tab.Navigator>
// </NavigationContainer>






// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// const Stack = createNativeStackNavigator();
// const Tab = createBottomTabNavigator();

// function Feed({ navigation }) {
//     return (
//         <View style={{ flex: 1,  justifyContent: 'center', alignItems: 'center' }}>
//             <Text>Feed Screen</Text>

//             <View style={{flexDirection:"row"}}>

//             <Button title='Profile' onPress={() => navigation.navigate("Profile")} />
//             <View style={{marginLeft: 5}}>
//                 <Button  title='Settings' onPress={() => navigation.navigate("Settings")} />
//             </View>

//             </View>


//         </View>
//     );
// }

// function Messages({ navigation }) {
//     return (
//         <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//             <Text>Messages Screen</Text>

//         </View>
//     );
// }

// function Home({ }) {
//     return (
//         <Tab.Navigator>
//             <Tab.Screen name="Feed" component={Feed} />
//             <Tab.Screen name="Messages" component={Messages} />
//         </Tab.Navigator>

//     );
// }


// function Profile({ navigation }) {
//     return (
//         <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//             <Text>Profile Screen</Text>

//         </View>
//     );
// }

// function Settings({ navigation }) {
//     return (
//         <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
//             <Text>Settings Screen</Text>

//         </View>
//     );
// }

{/* <NavigationContainer>
    <Stack.Navigator>
        <Stack.Screen name="Home" component={Home} options={{ headerShown: false }} />
        <Stack.Screen name="Profile" component={Profile} />
        <Stack.Screen name="Settings" component={Settings} />
    </Stack.Navigator>
</NavigationContainer> */}
