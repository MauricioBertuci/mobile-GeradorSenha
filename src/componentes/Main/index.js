import { Image, Text, TouchableOpacity, View } from 'react-native';
import {styles} from './style'
import Slider from '@react-native-community/slider';
// import Logo from "../../assets/Logo.png"

export default function App() {
  return (
    <View style={styles.container}>
      {/* <Image source={Logo} style={styles.logo}></Image> */}
      <Text style={styles.title}> 20 caracteres</Text>
      <View style={styles.area}>
        <Slider
        style={styles.slider}
        minimumValue={6}
        maximumValue={20}
        maximumTrackTintColor="red"
        minimumTrackTintColor='green'
        thumbTintColor="blue"
        ></Slider>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Gerar senha</Text>
      </TouchableOpacity>


    </View>
  );
}

