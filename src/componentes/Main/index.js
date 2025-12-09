import { Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import { useState } from 'react';
import {styles} from './style'
import Slider from '@react-native-community/slider';
import Logo from "../../assets/logo.png"
import { ModalPassword } from '../Modal';

// let charset = 
//   "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"


// Alterenativa
// Gera o alfabeto
const letraMaiusculas = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(65 + i) // com base na tabela ASCII, apartir do 65
).join("")
const letraMinusculas = Array.from({ length: 26 }, (_, i) =>
  String.fromCharCode(97 + i) // com base na tabela ASCII, apartir do 97
).join("")
// numeros
const numeros = "123456789"
// Simbolos
const simbolos = "!@#$%&*"
// Juntar tudo
const charset = letraMaiusculas + letraMinusculas + numeros + simbolos


export default function App() {
  const [size, setSize] = useState(13) // Valor que sempre vai abrir "PADRÃO"
  const [passWordValue, setPassWordValue] = useState("")
  const [modalVisible, setModalVisible] = useState(false)

  // Função para gerar senha
  function generatePassWord() {
    console.log("senha gerada com sucesso com ")
    let password = "";
    for (let i = 0, n = charset.length; i < size; i++) {
      password += charset.charAt(Math.floor(Math.random() *n))
    }
    console.log(password)
    setPassWordValue(password)
    setModalVisible(true)
    
  }


  return (
    <View style={styles.container}>
      <Image source={Logo} style={styles.logo}></Image>
      <Text style={styles.title}> {size} Caracteres</Text>
      <View style={styles.area}>
        <Slider
        style={styles.slider}
        minimumValue={6} // Minimo de caracteres
        maximumValue={20} // Maximo de caracteres
        maximumTrackTintColor="red"
        minimumTrackTintColor='green'
        thumbTintColor="blue"
        value={size}
        onValueChange={(value) => setSize (value)}
        step={1}
        ></Slider>
      </View>

      <TouchableOpacity style={styles.button} onPress={generatePassWord}>
        <Text style={styles.buttonText}>Gerar senha</Text>
      </TouchableOpacity>

      <Modal visible={modalVisible} animationType="fade" transparent={true}>
        <ModalPassword 
          password={passWordValue} // Exibir o passowrd gerado
          handleClose={() => setModalVisible(false)} // fechar o popup
        ></ModalPassword>
      </Modal>

    </View>
  );
}

