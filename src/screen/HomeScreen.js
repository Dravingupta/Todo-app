import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'



const HomeScreen = ({navigation}) => {
  return (
    <View style={styles.container} >
        <Text>
            All Tasks
        </Text>
        <Text>
            Hello
        </Text>
        <Button title='Login' onPress={()=>{
            navigation.navigate('LoginScreen')
        }} >

        </Button>
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container:{
        backgroundColor:"#dadada",
        justifyContent:"center",
        alignItems:"center",

    }
})