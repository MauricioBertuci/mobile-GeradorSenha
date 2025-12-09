import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor:"rgba(24,24,24,0.6)",
        alignItems: "center",
        justifyContent:"center",
    },
    content:{
        backgroundColor: "#fff",
        width:"85%",
        paddingTop: 24,
        paddingBottom:24,
        alignItems:"center",
        justifyContent:"center",
        borderRadius:8,
    },
    title:{
        fontSize:20,
        fontWeight:"bold",
        color:"#000",
        marginBottom:24,

    },
    innerPassword:{
        backgroundColor:"rgba(24,24,24,0.6)",
        width:"90%",
        padding:14,
        borderRadius:8
    },
    text:{
        color:"#fff",
        textAlign:"center",
        fontWeight:"bold"
    },
    buttonArea:{
        flexDirection: "row",
        width:"90%",
        marginTop:8,
        alignItems:"center",
        justifyContent:"space-around",
    },
    button:{
        flex:1,
        alignItems:"center",
        marginTop:14,
        marginBottom:14,
        padding:8,
    },
    buttonSave:{
        backgroundColor:"#392de9",
        borderRadius:8,
    },
    buttonSaveText:{
        color:"#fff",
        fontWeight:"bold",
    },

})