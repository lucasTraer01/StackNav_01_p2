import { StyleSheet } from 'react-native';

const estilos = StyleSheet.create({

  // Fundo principal
  Principal_fundo: {
    flex: 1,
    backgroundColor: '#0B0F2B', // azul escuro
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  // Texto pequeno de cima
  Principal_Subtit: {
    color: '#FFFFFF',
    fontSize: 16,
    marginBottom: 10,
    letterSpacing: 2,
  },

  // Imagem do sistema solar
  Principal_img: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginVertical: 20,
  },

  // Título principal
  Principal_tit: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },

  // Texto de baixo
  Principal_Subtit2: {
    color: '#AAAAAA',
    fontSize: 14,
    marginTop: 20,
    letterSpacing: 1,
  },


  tela_fundo: {
  flex: 1,
  backgroundColor: '#0B0F2B',
  alignItems: 'center',
  padding: 20,
  paddingTop: 60,
},

titulo: {
  color: '#FFFFFF',
  fontSize: 32,
  fontWeight: 'bold',
  marginBottom: 20,
},

planeta_img: {
  width: 180,
  height: 180,
  borderRadius: 100,
  marginBottom: 20,
},

texto: {
  color: '#FFFFFF',
  fontSize: 14,
  marginBottom: 10,
  textAlign: 'left',
  width: '100%',
},

botoes_container: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  marginTop: 30,
},

botao: {
  backgroundColor: '#2F80ED',
  paddingVertical: 12,
  paddingHorizontal: 15,
  borderRadius: 8,
  width: '48%',
  alignItems: 'center',
},

botaoTexto: {
  color: '#FFF',
  fontWeight: 'bold',
},

});

export default estilos;