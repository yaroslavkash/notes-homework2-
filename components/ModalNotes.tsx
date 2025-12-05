import React from 'react';
import { Modal, View, TextInput, StyleSheet, Text } from 'react-native';
import CustomButton from './CustomButton';

interface ModalNotesProps {
    visible: boolean;
    onClose: () => void;
    textNote: string;
    setTextNote: (text: string) => void;
    onAddNote: () => void;
}

export default function ModalNotes({
    visible,
    onClose,
    textNote,
    setTextNote,
    onAddNote
}: ModalNotesProps) {

    return (
        <Modal visible={visible} animationType="slide">
            <View style={styles.inputContainer}>
                <Text style={styles.title}>Нова нотатка</Text>

                <TextInput
                    placeholder="Введіть текст нотатки"
                    style={styles.input}
                    value={textNote}
                    onChangeText={setTextNote}
                />

                <View style={styles.buttonContainer}>
                    <CustomButton
                        title="Додати"
                        onPress={onAddNote}
                        variant="primary"
                        style={{ flex: 1, marginRight: 5 }}
                    />

                    <CustomButton
                        title="Відміна"
                        onPress={onClose}
                        variant="danger"
                        style={{ flex: 1, marginLeft: 5 }}
                    />
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    inputContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        borderColor: '#ccc',
        borderWidth: 1,
        padding: 15,
        marginBottom: 20,
        borderRadius: 10,
        backgroundColor: 'white',
    },
    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    }
});