import {StatusBar} from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import {NavigationContainer} from "@react-navigation/stack";
import Home from "./src/screens/Home";
import StackNavigator from "./src/navigation/StackNavigator"

export default function App(){
    return(
        <NavigationContainer>
            <StackNavigator/>
        </NavigationContainer>
    );
}