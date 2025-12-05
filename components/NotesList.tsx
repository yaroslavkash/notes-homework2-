import React from 'react';
import { FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';

export interface Note {
    id: string;
    text: string;
    done: boolean;
}

interface NotesListProps {
    notes: Note[];
    onDelete: (id: string) => void;
    onToggle: (id: string) => void;
}

export default function NotesList({ notes, onDelete, onToggle }: NotesListProps) {
    return (
        <FlatList
            data={notes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <TouchableOpacity
                    style={[styles.item, item.done && styles.itemDone]}
                    onPress={() => onToggle(item.id)}
                >
                    <Text style={[styles.text, item.done && styles.textDone]}>
                        {item.text}
                    </Text>

                    <TouchableOpacity onPress={() => onDelete(item.id)}>
                        <Text style={styles.deleteText}>❌</Text>
                    </TouchableOpacity>
                </TouchableOpacity>
            )}
        />
    );
}

const styles = StyleSheet.create({
    item: {
        padding: 15,
        borderRadius: 10,
        backgroundColor: 'white',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#eee',
    },
    itemDone: {
        backgroundColor: '#f0f0f0',
        borderColor: '#ccc',
    },
    text: {
        fontSize: 16,
        color: '#333',
    },
    textDone: {
        textDecorationLine: 'line-through',
        color: '#999',
    },
    deleteText: {
        fontSize: 18,
        color: 'red',
    }
});