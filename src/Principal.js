import React from 'react';
import { View, Text, Image, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import estilos from './styleSheet/estilos';

function Principal() {

  const img = require('../img/Principal.jpg');
  const nav = useNavigation();

  function proximaTela() {
    nav.navigate('Tela01');
  }

  return (
    <View style={estilos.Principal_fundo}>

      <Text style={estilos.Principal_Subtit}>
        Stack Navigation - parte 2
      </Text>

      <Image source={img} style={estilos.Principal_img} />

      <Text style={estilos.Principal_tit}>
        SISTEMA SOLAR
      </Text>

      <Button
        title="Iniciar Viagem"
        onPress={proximaTela}
      />

      <Text style={estilos.Principal_Subtit2}>
        DSV MOBILE
      </Text>

    </View>
  );
}

export default Principal;