import { Pressable, View, Text, TouchableOpacity } from "react-native";
import { styles } from "./style";

// npx expo install expo-clipboard
import * as Clipboard from "expo-clipboard"
// npx expo install @react-native-async-storage/async-storage
// npm install @react-navigation/native
// npx expo install react-native-screens react-native-safe-area-context
// npm install @react-navigation/bottom-tabs

export function ModalPassword({password, handleClose}) {
async function hancleCopyPassword() {
    await Clipboard.setStringAsync(password)
    alert("Senha copiada")
    handleClose() // fecha janela automaticamente
}




    return(
        <View style={styles.container}>
           <View style={styles.content}>
                <Text style={styles.title}>Senha gerada</Text>

                <Pressable style={styles.innerPassword} onLongPress={hancleCopyPassword}>
                    <Text style={styles.text}>{password}</Text>
                </Pressable>

                <View style={styles.buttonArea}>
                    <TouchableOpacity style={styles.button} onPress={handleClose}>
                        <Text style={styles.buttontext}>
                            Voltar
                        </Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.button, styles.buttonSave]}>
                        <Text style={styles.buttonSaveText}>
                            Salvar senha
                        </Text>
                    </TouchableOpacity>
                </View>
           </View>
        </View>
    )
}