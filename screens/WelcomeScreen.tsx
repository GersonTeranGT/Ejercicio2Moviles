import { Image, ImageBackground, StyleSheet, Text, TouchableOpacity, Vibration, View } from 'react-native'
import React from 'react'

export default function WelcomeScreen({ navigation }: any) {
    return (
        <ImageBackground
            source={{ uri: "https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg" }}
            style={styles.container}
        >
            <Text style={{ color: 'white', fontSize: 40, fontWeight: 'bold' }}>Welcome</Text>

            <TouchableOpacity
                onPress={() => navigation.navigate("Drawer", Vibration.vibrate(100))}
                style={styles.btn}
            >

                <View style={{ flexDirection: 'row-reverse' }}>
                    {/*envolver en un contenedor para alinear elementos */}
                    <Text style={{ fontSize: 25, color: "#3e41ecff", fontWeight: 'bold', }}>Ingresar</Text>
                    {/*<Image style={styles.img} source={require("../assets/images/bomba-nuclear.png")} />*/}
                </View>
            </TouchableOpacity>

        </ImageBackground>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //justify centra de arriba hacia abajo
        justifyContent: 'center',
        //alignItems para centrar de izquierda a derecha
        alignItems: 'center'
    },
    btn: {
        backgroundColor: "#4dbe0bff",
        height: 70,
        width: "60%",
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 30,
        boxShadow: ""
    },
    img: {
        height: 40,
        width: 40,
        marginRight: 9
    }
})