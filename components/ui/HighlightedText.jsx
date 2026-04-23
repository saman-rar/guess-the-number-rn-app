import { StyleSheet, Text } from 'react-native';
import Colors from '../../constants/colors';

const HighlightedText = ({ children, style }) => {
  return <Text style={[styles.highlightedText, style]}>{children}</Text>;
};
export default HighlightedText;

const styles = StyleSheet.create({
  highlightedText: {
    color: Colors.primary500,
    fontWeight: 'bold',
  },
});
