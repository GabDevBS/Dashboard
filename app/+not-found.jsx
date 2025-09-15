import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router'

export default function notfound() {
  return (
    <>
    <Stack.Stackscreen options={{ title: 'Not found!' }} />
    <View style={styles.container}>
      <Text style={styles.text}>Não foi encontrado!</Text>
      <Text style={styles.err}>404</Text>
      <Link href='/' style={styles.link}>Retorne a Pagina Inicial</Link>
    </View>
    </>
  )
}

const styles = StyleSheet.create({
  container:{
    flex: 1,  
    backgroundColor: '#FDF0D5',
    justifyContent:'center',
    alignItems:'center'
  },
  text:{
    color: '000814',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight:'bold'
  },
  err:{
    color:'000814',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: '400',
    fontWeight: 'bold',
  },
  link:{
    cursor:'pointer',
    color: '00B4D8',
    textAlign: 'center',
    alignItems:'center'
  }
})