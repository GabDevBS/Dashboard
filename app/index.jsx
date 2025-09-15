import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

export default function index() {
  return (
    <View styles={styles.container}>
      <Text>about</Text>
      <Link href={'/about'}>Vai para o sobre</Link>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'#25292e',
        justifyContent: 'center',
        alignItems: 'center'
    },
    text:{
        color:'#fff',
        fontSize:20,
        fontWeight:'bold',
        margin: 10,
    }
})