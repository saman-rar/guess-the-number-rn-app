import { SafeAreaView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import StartGame from './screens/StartGame';
import Game from './screens/Game';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {} from 'react-native';
import Colors from './constants/colors';
import GameOver from './screens/GameOver';
import { useFonts } from 'expo-font';

export default function App() {
  const [userNumber, setUserNumber] = useState();
  const [gameIsOver, setGameIsOver] = useState(false);
  const [guessRounds, setGuessRounds] = useState(0);

  const gameOverHandler = (roundsNumber) => {
    setGuessRounds(roundsNumber);
    setGameIsOver(true);
  };

  const startNeGame = () => {
    setUserNumber(null);
    setGuessRounds(0);
    setGameIsOver(false);
  };

  let screen = <StartGame onPickNumber={setUserNumber} />;

  if (userNumber) {
    screen = <Game userNumber={userNumber} onGameOver={gameOverHandler} />;
  }

  if (gameIsOver) {
    screen = (
      <GameOver
        userNumber={userNumber}
        rounds={guessRounds}
        onStartNewGame={startNeGame}
      />
    );
  }

  return (
    <LinearGradient
      colors={[Colors.primary700, Colors.accent500]}
      style={styles.screen}
    >
      <StatusBar style='light' />
      <SafeAreaView style={styles.screen}>{screen}</SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
