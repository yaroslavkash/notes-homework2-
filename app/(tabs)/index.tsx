import React, { useState } from 'react';
import { StyleSheet, View, SafeAreaView, Text } from 'react-native';
import NotesList, { Note } from '../../components/NotesList';
import ModalNotes from '../../components/ModalNotes';
import CustomButton from '../../components/CustomButton';

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [textNote, setTextNote] = useState('');

  const addNoteHandler = () => {
    if (textNote.trim().length === 0) return;

    const newNote: Note = {
      id: Math.random().toString(),
      text: textNote,
      done: false
    };

    setNotes(currentNotes => [...currentNotes, newNote]);
    setTextNote('');
    setModalVisible(false);
  };

  const deleteNoteHandler = (id: string) => {
    setNotes(currentNotes => currentNotes.filter(note => note.id !== id));
  };

  const toggleNoteHandler = (id: string) => {
    setNotes(currentNotes =>
      currentNotes.map(note =>
        note.id === id ? { ...note, done: !note.done } : note
      )
    );
  };

  const startAddNoteHandler = () => {
    setModalVisible(true);
  };

  const endAddNoteHandler = () => {
    setModalVisible(false);
    setTextNote('');
  };

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Мої нотатки</Text>
        <CustomButton
          title="+ Додати замітку"
          onPress={startAddNoteHandler}
        />
      </View>

      <NotesList
        notes={notes}
        onDelete={deleteNoteHandler}
        onToggle={toggleNoteHandler}
      />

      <ModalNotes
        visible={modalVisible}
        onClose={endAddNoteHandler}
        textNote={textNote}
        setTextNote={setTextNote}
        onAddNote={addNoteHandler}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
    backgroundColor: '#E8EAED',
  },
  header: {
    marginBottom: 20,
    marginTop: 30,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
});