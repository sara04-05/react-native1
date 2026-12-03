import React from "react"
import {View, Text, StyleSheet, Button} from "react-native";

const Home = ({navigation}) => {
    return(
        <View>
        <Text>Welcome to Home Page</Text>
        <Button
        title="Go to the about screen"
        onPress={()=> navigation.navigate("About")}
        />
        </View>
    )
}

const style = StyleSheet.create({
    container: {
        flex:1,
        alignItems: "center",
        justifyContent: "center"
    }
})

export default Home;