import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import estilos from './styleSheet/estilos';

function tela01({ navigation }) {

  const img = require('../img/mercurio.jpg'); 

  return (
    <View style={estilos.tela_fundo}>

      <Text style={estilos.titulo}>Mercúrio</Text>

      <Image source={img} style={estilos.planeta_img} />

      <Text style={estilos.texto}>
        Mercúrio é o planeta mais próximo do Sol.
      </Text>

      <Text style={estilos.texto}>• É o menor planeta do Sistema Solar.</Text>
      <Text style={estilos.texto}>• Um ano em Mercúrio dura apenas 88 dias terrestres.</Text>
      <Text style={estilos.texto}>• Durante o dia, a temperatura pode ultrapassar 400°C.</Text>
      <Text style={estilos.texto}>• À noite, a temperatura pode chegar a -180°C.</Text>

      <View style={estilos.botoes_container}>

        {/* BOTÃO VOLTAR → vai pra Principal */}
        <TouchableOpacity 
          style={estilos.botao}
          onPress={() => navigation.navigate('Principal')}
        >
          <Text style={estilos.botaoTexto}>VOLTAR</Text>
        </TouchableOpacity>

        {/* BOTÃO PRÓXIMO → vai pra Tela02 */}
        <TouchableOpacity 
          style={estilos.botao}
          onPress={() => navigation.navigate('Tela02')}
        >
          <Text style={estilos.botaoTexto}>PRÓXIMO PLANETA</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

export default tela01;