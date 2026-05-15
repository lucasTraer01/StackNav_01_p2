import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import estilos from './styleSheet/estilos';

function tela03({ navigation }) {

  const img = require('../img/marte.jpg'); 

 return (
    <View style={[estilos.tela_fundo, { backgroundColor: '#4A1F1B' }]}>

      <Text style={estilos.titulo}>Marte</Text>

      <Image source={img} style={estilos.planeta_img} />

      <Text style={estilos.texto}>
        Marte é conhecido como o planeta vermelho.
      </Text>

      <Text style={estilos.texto}>
        • A coloração avermelhada é causada por óxido de ferro.
      </Text>

      <Text style={estilos.texto}>
        • Marte possui o maior vulcão do Sistema Solar.
      </Text>

      <Text style={estilos.texto}>
        • Cientistas estudam a possibilidade de vida antiga no planeta.
      </Text>

      <Text style={estilos.texto}>
        • Missões espaciais investigam Marte constantemente.
      </Text>

      <View style={[estilos.botoes_container, { justifyContent: 'center' }]}>

        <TouchableOpacity 
          style={estilos.botao}
          onPress={() => navigation.navigate('Tela02')}
        >
          <Text style={estilos.botaoTexto}>VOLTAR</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

export default tela03;