import { Image, StyleSheet, Text, View } from 'react-native';
import Title from '../components/ui/Title';
import Colors from '../constants/colors';
import HighlightedText from '../components/ui/HighlightedText';
import Button from '../components/ui/Button';

const GameOver = ({ rounds, userNumber, onStartNewGame }) => {
  return (
    <View style={styles.container}>
      <Title>GAME OVER!</Title>
      <View style={styles.imageContainer}>
        <Image
          style={styles.image}
          source={require('../assets/images/success.jpg')}
        />
      </View>
      <Text style={styles.summaryText}>
        Your phone needed <HighlightedText>{rounds}</HighlightedText> rounds to
        guess the number <HighlightedText>{userNumber}</HighlightedText>.
      </Text>
      <Button
        onPress={onStartNewGame}
        style={styles.newGameButton}
        textStyle={styles.newGameButtonText}
        textPressedStyle={styles.newGameButtonTextPressed}
      >
        Start New Game
      </Button>
    </View>
  );
};
export default GameOver;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 30,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },

  imageContainer: {
    width: '60%',
    aspectRatio: 1,
    borderRadius: 150,
    overflow: 'hidden',
    borderWidth: 3,
    borderColor: Colors.primary800,
  },

  image: {
    width: '100%',
    height: '100%',
  },

  summaryText: {
    fontSize: 23,
    textAlign: 'center',
  },

  newGameButton: {
    paddingVertical: 15,
    paddingHorizontal: 25,
  },

  newGameButtonText: {
    fontSize: 20,
  },

  newGameButtonTextPressed: {
    fontSize: 21,
  },
});
