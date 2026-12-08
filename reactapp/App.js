import React from "react";
import {NavigationContainer} from "@react-navigation/native"
import BottomTabNavigator from "./src/navigation/TabNavigator";
// import StackNavigator from "./src/navigation/StackNavigator"

const App =() =>{
    return(
        <NavigationContainer>
            <BottomTabNavigator/>
        </NavigationContainer>
    );
}
export default App;