import React from 'react';
import { View, Text, Pressable } from 'react-native';

export function Account({navigation}:any) {

  function navToHome(){
    navigation.navigate('home');
  }

  function navToServices(){
    navigation.navigate('services');
  }

   function NavToPassword(){
    navigation.navigate('password');
  }

  return (
    <View>
      <Text>TELA = ACCOUNT</Text>
       <Pressable onPress={navToHome}>
            <Text>Voltar a home</Text>
        </Pressable>
        <Pressable onPress={NavToPassword}>
            <Text>Esqueceu sua senha?</Text>
        </Pressable>
            <Pressable onPress={navToServices}>
            <Text>Serviços</Text>
        </Pressable>
           
    </View>
  );
}