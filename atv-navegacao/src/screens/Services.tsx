import React from 'react';
import { View, Text, Pressable } from 'react-native';

export function Services({navigation}:any) {

  function navToHome(){
    navigation.navigate('home');
  }

  function navToAccount(){
    navigation.navigate('account');
  }

   function NavToPassword(){
    navigation.navigate('password');
  }

  return (
    <View>
      <Text>TELA = SERVICES </Text>
       <Pressable onPress={navToHome}>
            <Text>Voltar a home</Text>
        </Pressable>
        <Pressable onPress={NavToPassword}>
            <Text>Esqueceu sua senha?</Text>
        </Pressable>
            <Pressable onPress={navToAccount}>
            <Text>Conta</Text>
        </Pressable>
           
    </View>
  );
}