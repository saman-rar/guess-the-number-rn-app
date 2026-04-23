import { StyleSheet, Text, View } from 'react-native';
import Colors from '../../constants/colors';

const GuessLogItem = ({ round, guess }) => {
  return (
    <View style={styles.container}>
      <Text>Opponent's Guess: {guess}</Text>
      <Text>#{round}</Text>
    </View>
  );
};
export default GuessLogItem;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.primary800,
    borderRadius: 40,
    padding: 12,
    marginVertical: 8,
    backgroundColor: Colors.accent500,
    flexDirection: 'row',
    justifyContent: 'space-between',
    elevation: 4,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 3,
  },
});
