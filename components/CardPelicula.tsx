import { Button, Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'

export default function CardPelicula(props: any) {
    //console.log(props.pelicula);
    const [verModal, setVerModal] = useState(false)

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={() => setVerModal(true)}
        >
            <Text style={styles.title}>{props.pelicula.titulo}</Text>


            <Image
                style={styles.img}
                source={{ uri: props.pelicula.enlaces.image }}
            />
            {/*MODAL */}
            <Modal visible={verModal} transparent>
                <View style={styles.modal}>
                    
                    <View style={styles.modalContainer}>
                        <Text style={styles.titleModal}>Detalles</Text>
                        <Text style={styles.title}>{props.pelicula.titulo}</Text>
                        <Image
                            style={styles.imgModal}
                            source={{ uri: props.pelicula.enlaces.image }}
                        />
                        <Text style={styles.description}>{props.pelicula.descripcion}</Text>
                        <Button title='Cerrar' onPress={() => setVerModal(false)} />
                    </View>

                </View>

            </Modal>

        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "#fcddddff",
        height: 200,
        margin: 10,
        borderRadius: 20,
        padding: 15,
        shadowColor: "#0f0d0dff",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
    },
    img: {
        height: "80%",
        width: "100%",
        resizeMode: 'center',
        borderRadius:80
    },
    title: {
        textAlign: 'center',
        fontSize: 15,
        fontWeight: 'bold'
    },
    seccionContainer: {
        alignItems: 'center',
        justifyContent: 'center'
    },
    description: {
        fontSize: 20,
        textAlign: 'center',
        marginBottom:15
    },
    modal: {
        backgroundColor: "#666666d3",
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',

    },
    modalContainer: {
        backgroundColor: "#f3ececff",
        height: 400,
        width: "89%",
        padding: 10,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'stretch'
    },
    imgModal: {
        height: 90,
        width: 100,
        resizeMode: 'contain',
        alignSelf: 'center'
    },
    titleModal: {
        fontSize: 20,
        fontWeight: 'bold'
    }
})