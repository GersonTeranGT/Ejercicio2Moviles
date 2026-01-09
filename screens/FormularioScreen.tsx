import { Alert, Button, StyleSheet, Switch, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'

export default function FormularioScreen() {

    const [nombre, setNombre] = useState("");
    const [edad, setEdad] = useState(0);
    const [genero, setGenero] = useState(false)

    function mensaje(){
        let gen = "Maculino"

        if(genero){
            gen= "Femenino"
        }

        Alert.alert("Mensaje", `El ususario: ${nombre} con ${edad} años y genero ${gen} se ha registrado`)
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Formulario de registro</Text>
            <TextInput
                placeholder='Ingresa nombre: '
                onChangeText={(texto) => setNombre(texto)}
                style={styles.input}
            />
            <TextInput
                placeholder='Ingresa edad: '
                onChangeText={(texto) => setEdad(+texto)}
                style={styles.input}
            />
            <View style={styles.fila}>

            <Text>Género (M)</Text>

            <Switch 
            value={genero} 
            onValueChange={(valor)=> setGenero(valor)}
            />
            <Text>Género (F)</Text>
            </View>
            <Button 
            title='Guardar' 
            onPress={mensaje}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    container:{
        justifyContent: 'center',
        alignItems: 'center'
    },
    title:{
        fontSize:20,
        marginVertical:20,
        fontWeight:'bold'
    },
    fila:{
        flexDirection:'row',
        alignItems: 'center'
    },
    input:{
        borderRadius: 10,
        backgroundColor: "#b1aeaeff",
        fontSize:20,
        marginBottom: 12,
        marginLeft:9,
        width:"90%",
        
    },
})