import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';

const App = () => {
  const [activeTab, setActiveTab] = useState('Timetable');
  const [isDarkMode, setIsDarkMode] = useState(false);

 
  const [timetable, setTimetable] = useState([]);
  const [classInput, setClassInput] = useState({ name: '', time: '', day: '', room: '', priority: 'Medium' });
  const [editIndex, setEditIndex] = useState(null);

 
  const [assignments, setAssignments] = useState([]);
  const [assignmentInput, setAssignmentInput] = useState({ title: '', due: '', subject: '', priority: 'Medium', status: 'Pending' });

  
  const [timer, setTimer] = useState(1500); 
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroLog, setPomodoroLog] = useState([]);

 
  const [goals, setGoals] = useState([]);
  const [goalInput, setGoalInput] = useState({ text: '', deadline: '', status: 'Not Started', priority: 'Medium' });

  
  const [flashcards, setFlashcards] = useState([]);
  const [flashInput, setFlashInput] = useState({ front: '', back: '', subject: '' });

 
  const [notes, setNotes] = useState([]);
  const [noteInput, setNoteInput] = useState({ title: '', content: '' });

  const [searchClass, setSearchClass] = useState('');

  
  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (timer === 0) {
      setPomodoroLog([...pomodoroLog, new Date().toLocaleTimeString()]);
      setIsRunning(false);
      setTimer(1500);
      Alert.alert('Pomodoro complete!');
    }
  }, [timer]);

  const resetInput = (type) => {
    if (type === 'class') setClassInput({ name: '', time: '', day: '', room: '', priority: 'Medium' });
    if (type === 'assignment') setAssignmentInput({ title: '', due: '', subject: '', priority: 'Medium', status: 'Pending' });
    if (type === 'goal') setGoalInput({ text: '', deadline: '', status: 'Not Started', priority: 'Medium' });
    if (type === 'flash') setFlashInput({ front: '', back: '', subject: '' });
    if (type === 'note') setNoteInput({ title: '', content: '' });
  };

  const Section = ({ title, children }) => (
    <View style={{ marginBottom: 30 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: isDarkMode ? 'white' : 'black' }}>{title}</Text>
      {children}
    </View>
  );

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      padding: 20,
      backgroundColor: isDarkMode ? '#121212' : '#f0f0f0',
    },
    input: {
      backgroundColor: isDarkMode ? '#333' : '#fff',
      color: isDarkMode ? '#fff' : '#000',
      padding: 10,
      marginBottom: 10,
      borderRadius: 5,
    },
    button: {
      backgroundColor: '#4a90e2',
      padding: 10,
      borderRadius: 5,
      marginBottom: 10,
    },
    buttonText: {
      color: 'white',
      textAlign: 'center',
    },
    card: {
      padding: 10,
      marginBottom: 10,
      borderRadius: 5,
      backgroundColor: isDarkMode ? '#444' : '#fff',
    },
    tabButton: {
      padding: 10,
      margin: 5,
      borderRadius: 5,
      backgroundColor: '#888',
    },
    activeTab: {
      backgroundColor: '#4a90e2',
    },
    tabText: {
      color: 'white',
      textAlign: 'center',
    },
  });

  return (
    <ScrollView style={styles.container}>
      <Text style={{ fontSize: 32, fontWeight: 'bold', textAlign: 'center', marginBottom: 20, color: isDarkMode ? 'white' : 'black' }}>
        🎓 Edu App
      </Text>

      {/* Tabs */}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center' }}>
        {['Timetable', 'Assignments', 'Pomodoro', 'Goals', 'Flashcards', 'Notes', 'Analytics'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tabButton, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab)}
          >
            <Text style={styles.tabText}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Timetable */}
      {activeTab === 'Timetable' && (
        <Section title="📅 Timetable">
          <TextInput style={styles.input} placeholder="Class Name" value={classInput.name} onChangeText={(text) => setClassInput({ ...classInput, name: text })} />
          <TextInput style={styles.input} placeholder="Time" value={classInput.time} onChangeText={(text) => setClassInput({ ...classInput, time: text })} />
          <TextInput style={styles.input} placeholder="Day" value={classInput.day} onChangeText={(text) => setClassInput({ ...classInput, day: text })} />
          <TextInput style={styles.input} placeholder="Room" value={classInput.room} onChangeText={(text) => setClassInput({ ...classInput, room: text })} />
          <Picker selectedValue={classInput.priority} onValueChange={(itemValue) => setClassInput({ ...classInput, priority: itemValue })}>
            <Picker.Item label="Low" value="Low" />
            <Picker.Item label="Medium" value="Medium" />
            <Picker.Item label="High" value="High" />
          </Picker>
          <Button title={editIndex !== null ? 'Update Class' : 'Add Class'} onPress={() => {
            const updated = [...timetable];
            if (editIndex !== null) updated[editIndex] = classInput;
            else updated.push(classInput);
            setTimetable(updated);
            setEditIndex(null);
            resetInput('class');
          }} />
          {timetable.map((entry, index) => (
            <View key={index} style={styles.card}>
              <Text>{entry.name} - {entry.time} - {entry.day} - {entry.room} ({entry.priority})</Text>
              <Button title="Edit" onPress={() => { setClassInput(entry); setEditIndex(index); }} />
              <Button title="Delete" onPress={() => setTimetable(timetable.filter((_, i) => i !== index))} />
            </View>
          ))}
        </Section>
      )}

      {/* Assignments */}
      {activeTab === 'Assignments' && (
        <Section title="📝 Assignments">
          <TextInput style={styles.input} placeholder="Assignment Title" value={assignmentInput.title} onChangeText={(text) => setAssignmentInput({ ...assignmentInput, title: text })} />
          <TextInput style={styles.input} placeholder="Due Date" value={assignmentInput.due} onChangeText={(text) => setAssignmentInput({ ...assignmentInput, due: text })} />
          <TextInput style={styles.input} placeholder="Subject" value={assignmentInput.subject} onChangeText={(text) => setAssignmentInput({ ...assignmentInput, subject: text })} />
          <Picker selectedValue={assignmentInput.priority} onValueChange={(itemValue) => setAssignmentInput({ ...assignmentInput, priority: itemValue })}>
            <Picker.Item label="Low" value="Low" />
            <Picker.Item label="Medium" value="Medium" />
            <Picker.Item label="High" value="High" />
          </Picker>
          <Button title="Add Assignment" onPress={() => {
            setAssignments([...assignments, assignmentInput]);
            resetInput('assignment');
          }} />
          {assignments.map((assignment, index) => (
            <View key={index} style={styles.card}>
              <Text>{assignment.title} - {assignment.due} - {assignment.subject} ({assignment.priority})</Text>
              <Button title={assignment.status === 'Done' ? 'Undo' : 'Mark Done'} onPress={() => {
                const updated = [...assignments];
                updated[index].status = updated[index].status === 'Done' ? 'Pending' : 'Done';
                setAssignments(updated);
              }} />
              <Button title="Delete" onPress={() => setAssignments(assignments.filter((_, i) => i !== index))} />
            </View>
          ))}
        </Section>
      )}

      {/* Pomodoro */}
      {activeTab === 'Pomodoro' && (
        <Section title="⏳ Pomodoro Timer">
          <Text style={{ fontSize: 18, color: isDarkMode ? 'white' : 'black' }}>
            {Math.floor(timer / 60)}:{(timer % 60).toString().padStart(2, '0')}
          </Text>
          <Button title={isRunning ? 'Pause' : 'Start'} onPress={() => setIsRunning(!isRunning)} />
          <Button title="Reset" onPress={() => { setIsRunning(false); setTimer(1500); }} />
          <Text style={{ marginTop: 10, color: isDarkMode ? 'white' : 'black' }}>Completed Sessions: {pomodoroLog.length}</Text>
        </Section>
      )}

      {/* Goals */}
      {activeTab === 'Goals' && (
        <Section title="🎯 Goals">
          <TextInput style={styles.input} placeholder="Goal Text" value={goalInput.text} onChangeText={(text) => setGoalInput({ ...goalInput, text })} />
          <TextInput style={styles.input} placeholder="Deadline" value={goalInput.deadline} onChangeText={(text) => setGoalInput({ ...goalInput, deadline: text })} />
          <Picker selectedValue={goalInput.priority} onValueChange={(itemValue) => setGoalInput({ ...goalInput, priority: itemValue })}>
            <Picker.Item label="Low" value="Low" />
            <Picker.Item label="Medium" value="Medium" />
            <Picker.Item label="High" value="High" />
          </Picker>
          <Button title="Add Goal" onPress={() => {
            setGoals([...goals, goalInput]);
            resetInput('goal');
          }} />
          {goals.map((goal, index) => (
            <View key={index} style={styles.card}>
              <Text>{goal.text} - {goal.deadline} ({goal.priority})</Text>
              <Button title={goal.status === 'Completed' ? 'Undo' : 'Mark Completed'} onPress={() => {
                const updated = [...goals];
                updated[index].status = updated[index].status === 'Completed' ? 'Not Started' : 'Completed';
                setGoals(updated);
              }} />
              <Button title="Delete" onPress={() => setGoals(goals.filter((_, i) => i !== index))} />
            </View>
          ))}
        </Section>
      )}

      {/* Flashcards */}
      {activeTab === 'Flashcards' && (
        <Section title="🧠 Flashcards">
          <TextInput style={styles.input} placeholder="Front Text" value={flashInput.front} onChangeText={(text) => setFlashInput({ ...flashInput, front: text })} />
          <TextInput style={styles.input} placeholder="Back Text" value={flashInput.back} onChangeText={(text) => setFlashInput({ ...flashInput, back: text })} />
          <TextInput style={styles.input} placeholder="Subject" value={flashInput.subject} onChangeText={(text) => setFlashInput({ ...flashInput, subject: text })} />
          <Button title="Add Flashcard" onPress={() => {
            setFlashcards([...flashcards, flashInput]);
            resetInput('flash');
          }} />
          {flashcards.filter(card => card.subject.includes(searchClass)).map((card, index) => (
            <TouchableOpacity key={index} style={styles.card} onPress={() => {
              Alert.alert('Flashcard', `${card.front} ➜ ${card.back}`);
            }}>
              <Text style={{ color: isDarkMode ? 'white' : 'black' }}>{card.subject}: {card.front}</Text>
            </TouchableOpacity>
          ))}
        </Section>
      )}

      {/* Notes */}
      {activeTab === 'Notes' && (
        <Section title="📝 Notes">
          <TextInput style={styles.input} placeholder="Note Title" value={noteInput.title} onChangeText={(text) => setNoteInput({ ...noteInput, title: text })} />
          <TextInput style={styles.input} placeholder="Note Content" value={noteInput.content} onChangeText={(text) => setNoteInput({ ...noteInput, content: text })} />
          <Button title="Add Note" onPress={() => {
            setNotes([...notes, noteInput]);
            resetInput('note');
          }} />
          {notes.filter(note => note.title.toLowerCase().includes(searchClass.toLowerCase())).map((note, index) => (
            <View key={index} style={styles.card}>
              <Text style={{ fontWeight: 'bold', color: isDarkMode ? 'white' : 'black' }}>{note.title}</Text>
              <Text style={{ color: isDarkMode ? '#ccc' : '#333' }}>{note.content}</Text>
              <Button title="Delete" onPress={() => setNotes(notes.filter((_, i) => i !== index))} />
            </View>
          ))}
        </Section>
      )}

      {/* Analytics */}
      {activeTab === 'Analytics' && (
        <Section title="📊 Analytics Summary">
          <Text style={{ color: isDarkMode ? 'white' : 'black' }}>Total Classes: {timetable.length}</Text>
          <Text style={{ color: isDarkMode ? 'white' : 'black' }}>
            Assignments Done: {assignments.filter(a => a.status === 'Done').length} / {assignments.length}
          </Text>
          <Text style={{ color: isDarkMode ? 'white' : 'black' }}>
            Goals Completed: {goals.filter(g => g.status === 'Completed').length} / {goals.length}
          </Text>
          <Text style={{ color: isDarkMode ? 'white' : 'black' }}>
            Pomodoro Sessions Completed: {pomodoroLog.length}
          </Text>
        </Section>
      )}

      {/* Dark Mode Toggle */}
      <Button title={isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'} onPress={() => setIsDarkMode(!isDarkMode)} />
    </ScrollView>
  );
};

export default App;
