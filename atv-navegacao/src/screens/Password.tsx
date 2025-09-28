import React from 'react';
import { View, Text, Pressable } from 'react-native';

export function Password({navigation}:any) {

  function NavToServices(){
    navigation.navigate('services');
  }

  function navToAccount(){
    navigation.navigate('account');
  }

  function navToHome(){
    navigation.navigate('home');
  }

  return (
    <View>
      <Text>TELA = PASSWORD</Text>
       <Pressable onPress={navToHome}>
            <Text>Voltar a home</Text>
        </Pressable>
        <Pressable onPress={NavToServices}>
            <Text>Serviços</Text>
        </Pressable>
            <Pressable onPress={navToAccount}>
            <Text>Conta</Text>
        </Pressable>
           
    </View>
  );
}