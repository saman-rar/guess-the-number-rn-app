import { Alert, StyleSheet, TextInput, View } from 'react-native';
import Button from '../components/ui/Button';
import Title from '../components/ui/Title';
import { useState } from 'react';
import Colors from '../constants/colors';
import Card from '../components/ui/Card';
import InstructionText from '../components/ui/InstructionText';

const StartGame = ({ onPickNumber }) => {
  const [input, setInput] = useState('');

  const confirmInputHandler = () => {
    const chosenNumber = parseInt(input);

    if (isNaN(chosenNumber) || chosenNumber <= 0 || chosenNumber > 99) {
      Alert.alert(
        'Invalid number!',
        'Number has to be a number between 1 and 99.',
        [{ text: 'Okay', style: 'destructive', onPress: () => setInput('') }],
      );
      return;
    }

    onPickNumber(chosenNumber);
  };

  return (
    <View style={styles.screen}>
      <Title>Guess My Number</Title>
      <Card>
        <InstructionText>Enter a number</InstructionText>
        <TextInput
          style={styles.input}
          maxLength={2}
          keyboardType='number-pad'
          value={input}
          onChangeText={(inputText) => setInput(inputText)}
        />
        <View style={styles.actionsContainer}>
          <Button onPress={() => setInput('')} style={styles.button}>
            Reset
          </Button>
          <Button onPress={confirmInputHandler} style={styles.button}>
            Confirm
          </Button>
        </View>
      </Card>
    </View>
  );
};

export default StartGame;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    marginTop: 100,
    alignItems: 'center',
  },

  input: {
    width: 60,
    fontSize: 32,
    borderBottomWidth: 3,
    borderBottomColor: Colors.accent500,
    color: Colors.accent500,
    marginBottom: 10,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  actionsContainer: {
    flexDirection: 'row',
    gap: 3,
  },

  button: {
    flex: 1,
  },
});
