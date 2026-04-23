import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import Title from '../components/ui/Title';
import { useEffect, useState } from 'react';
import NumberContainer from '../components/game/NumberContainer';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import InstructionText from '../components/ui/InstructionText';
import { Ionicons } from '@expo/vector-icons';
import GuessLogItem from '../components/game/GuessLogItem';

const generateRandomBetween = (min, max, excelude) => {
  const radnomNumber = Math.floor(Math.random() * (max - min)) + min;

  if (radnomNumber === excelude) {
    return generateRandomBetween(min, max, excelude);
  } else {
    return radnomNumber;
  }
};

let min = 1;
let max = 100;

const Game = ({ userNumber, onGameOver }) => {
  const initialGuess = generateRandomBetween(1, 100, userNumber);

  const [currentGuess, setCurrentGuess] = useState(initialGuess);
  const [guessRounds, setGuessRounds] = useState([initialGuess]);

  useEffect(() => {
    if (currentGuess === userNumber) {
      onGameOver(guessRounds.length);
    }
  }, [currentGuess, userNumber, onGameOver]);

  useEffect(() => {
    min = 1;
    max = 100;
  }, []);

  const nextGuessHandler = (direction) => {
    if (
      (direction === 'lower' && currentGuess < userNumber) ||
      (direction === 'greater' && currentGuess > userNumber)
    ) {
      Alert.alert("Dont' lie!", 'You know that this is wrong...', [
        { text: 'Sorry', style: 'cancel' },
      ]);
      return;
    }
    if (direction === 'lower') {
      max = currentGuess;
    } else {
      min = currentGuess + 1;
    }
    const newRandomNumber = generateRandomBetween(min, max, currentGuess);
    setCurrentGuess(newRandomNumber);
    setGuessRounds((prevGuessRounds) => [newRandomNumber, ...prevGuessRounds]);
  };

  return (
    <View style={styles.screen}>
      <Title>Opponent's Guess</Title>
      <NumberContainer>{currentGuess}</NumberContainer>
      <Card>
        <InstructionText style={styles.instructionText}>
          Higher or lower?
        </InstructionText>
        <View style={styles.actionsContainer}>
          <Button
            onPress={nextGuessHandler.bind(this, 'lower')}
            style={styles.button}
          >
            <Ionicons name='remove' size={24} />
          </Button>
          <Button
            onPress={nextGuessHandler.bind(this, 'greater')}
            style={styles.button}
          >
            <Ionicons name='add' size={24} />
          </Button>
        </View>
      </Card>
      <View style={styles.listContainer}>
        <FlatList
          data={guessRounds}
          renderItem={(data) => (
            <GuessLogItem
              round={guessRounds.length - data.index}
              guess={data.item}
            />
          )}
          keyExtractor={(item) => item}
        />
      </View>
    </View>
  );
};
export default Game;

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 24,
    marginTop: 28,
    alignItems: 'center',
  },

  instructionText: {
    marginBottom: 14,
  },

  actionsContainer: {
    flexDirection: 'row',
    gap: 3,
  },

  button: {
    flex: 1,
  },

  listContainer: {
    flex: 1,
    padding: 16,
  },
});
