import React from "react"
import {View, Text, StyleSheet, Button} from "react-native";

const Home = ({navigation}) => {
    return(
        <View style={StyleSheet.container}>
        <Text>Welcome to About Page</Text>
        <Button
        title="Go to home screen"
        onPress={()=> navigation.goback()}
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

export default About;