import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import CardPelicula from '../components/CardPelicula'

export default function PeliculasScreen() {

    let URL = "https://jritsqmet.github.io/web-api/peliculas2.json"
    const [peliculas, setPeliculas] = useState([])

    useEffect(() => {
        leer()

        //console.log(peliculas)
    }, [])

    async function leer() {
        const resp = await fetch(URL);
        const json = await resp.json();
        setPeliculas(json.peliculas);
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Peliculas</Text>
            <FlatList
            data={peliculas}
            renderItem={({item}:any)=>
                <CardPelicula pelicula={item}/>
            }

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