import React, { useState } from 'react';
import Constant from 'expo-constants';
import {
  StyleSheet,
  Text,
  View,
  Platform,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { colors } from './src/utils/colors';
import { Focus } from './src/features/focus';
import { TextInput } from 'react-native-paper';
import { RoundedButton } from './src/componet/RoundedButton';
import {Timer} from './src/features/timer'
import {FocusHistory} from './src/features/FocusHistory'
// You can import supported modules from npm

export default function App() {
  const [currentSubject, setCurrentSubject] = useState(null);
    const [history, setHistory] = useState(['temp'])

  return (
    <View style={styles.container}>
      {!currentSubject ? (
        <>
        <Focus addSubject={setCurrentSubject} />
        <FocusHistory history={history} />
        </>

      ) : (
       <Timer 
       focusSubject={currentSubject}
       onTimerEnd = {(subject) => { setHistory([...history,subject])}}
       clearSubject = {() => setCurrentSubject(null)}
       />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: colors.green,
  },
});
