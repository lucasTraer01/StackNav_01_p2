import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import estilos from './styleSheet/estilos';

function tela02({ navigation }) {

  const img = require('../img/venus.jpg');

  return (
    <View style={[estilos.tela_fundo, { backgroundColor: '#3B1F1A' }]}>

      <Text style={estilos.titulo}>Vênus</Text>

      <Image source={img} style={estilos.planeta_img} />

      <Text style={estilos.texto}>
        Vênus é o planeta mais quente do Sistema Solar.
      </Text>

      <Text style={estilos.texto}>
        • Vênus possui uma atmosfera extremamente densa.
      </Text>

      <Text style={estilos.texto}>
        • Sua temperatura média é superior a 450°C.
      </Text>

      <Text style={estilos.texto}>
        • O planeta gira no sentido contrário da maioria dos planetas.
      </Text>

      <Text style={estilos.texto}>
        • É conhecido como a "estrela d'alva".
      </Text>

      <View style={estilos.botoes_container}>

        {/* BOTÃO VOLTAR → volta pra Tela01 */}
        <TouchableOpacity 
          style={estilos.botao}
          onPress={() => navigation.navigate('Tela01')}
        >
          <Text style={estilos.botaoTexto}>VOLTAR</Text>
        </TouchableOpacity>

        {/* BOTÃO PRÓXIMO → vai pra Tela03 */}
        <TouchableOpacity 
          style={estilos.botao}
          onPress={() => navigation.navigate('Tela03')}
        >
          <Text style={estilos.botaoTexto}>PRÓXIMO PLANETA</Text>
        </TouchableOpacity>

      </View>

    </View>
  );
}

export default tela02;