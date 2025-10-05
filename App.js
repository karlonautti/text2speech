import SegmentedControl from '@react-native-segmented-control/segmented-control';
import * as Speech from 'expo-speech';
import React, { useState } from 'react';
import { Button, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("en");

  const languages = ["English", "Suomi", "Svenska"];
  const languageCodes = {
    English: "en-US",
    Suomi: "fi-FI",
    Svenska: "sv-SE",
  };

  const speak = () => {
    if (text.trim() === "") {
      Speech.speak("Please type something first", { language: "en-US" });
      return;
    }

    Speech.speak(text, {
      language: languageCodes[language[selectedIndex]],
      rate: 1.0,
    });
  };

  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Text-to-Speech Demo</Text>
      
      <SegmentedControl
        values={languages} 
        selectedIndex={selectedIndex}
        onChange={(event) => {
          setSelectedIndex(event.nativeEvent.selectedSegmentIndex);
          setLanguage(languageCodes[languages[event.nativeEvent.selectedSegmentIndex]]);
        }}
        style={styles.segment}
      />

      <TextInput
        style={styles.input}
        placeholder="Type here to speak..."
        value={text}
        onChangeText={setText}
        multiline 
      />

      <Button title="Speak" onPress={speak} />

      <Text style={styles.info}>Chosen language: {languages[selectedIndex]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  segment: {
    width: '100%',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderColor: 'gray',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    minHeight: 100,
    backgroundColor: '#fff',
    marginBottom: 20,
    textAlignVertical: 'top',
  },
  info: {
    marginTop: 15,
    fontStyle: 'italic',
  },
});
