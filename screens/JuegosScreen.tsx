import { FlatList, StyleSheet, Switch, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardJuego from '../components/CardJuego'

export default function JuegosScreen() {

    let URL = "https://jritsqmet.github.io/web-api/videojuegos.json"
    const [juegos, setJuegos] = useState([])

    const [horizontal, setHorizontal] = useState(false)



    useEffect(() => {
        leer()

        console.log(juegos)
    }, [])


    async function leer() {
        const resp = await fetch(URL);
        const json = await resp.json();
        setJuegos(json.videojuegos);
    }
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Juegos</Text>
            <Switch
                value={horizontal}
                onValueChange={(valor) => setHorizontal(valor)}
            />
            <FlatList
                data={juegos}
                renderItem={({ item }: any) =>
                    <CardJuego videojuego={item} />
                }
                horizontal={horizontal}
            />
        </View>
    )
}

const styles = StyleSheet.create({
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        color: "#333",
        marginVertical: 10,
        letterSpacing: 0.5,

    },
    container: {
        backgroundColor: "#DDDDDD",
        padding: 15,
        margin: 10,
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    }
})