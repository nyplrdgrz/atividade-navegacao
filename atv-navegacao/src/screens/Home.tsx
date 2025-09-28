import React from 'react';
import { Pressable, View, Text } from 'react-native';

import {styles} from './HomeStyle';

export function Home({navigation}:any) {

  function NavToServices(){
    navigation.navigate('services');
  }

  function navToAccount(){
    navigation.navigate('account');
  }

  function navToPassword(){
    navigation.navigate('password');
  }

  
  return (
    <View style={styles.container}>
      <Text>HOME</Text>
        <Pressable style={styles.botao} onPress={NavToServices}>
            <Text style={styles.textoBotao}>Serviços</Text>
        </Pressable>
            <Pressable style={styles.botao} onPress={navToAccount}>
            <Text style={styles.textoBotao}>Conta</Text>
        </Pressable>
            <Pressable onPress={navToPassword}>
              <Text style={styles.esqueceuSenha}>Ainda não tem conta?</Text>
        </Pressable>
    </View>
  );
}