import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'

export default function about() {
  return (
    <View styles={styles.container}>
      <Text style={styles.text}>Sobre nós</Text>
      <Link href={'/'}>Vai para a página inicial</Link>
    </View>
  )
}

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:'black',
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