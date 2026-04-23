import { StyleSheet, View } from 'react-native';
import Colors from '../../constants/colors';
import { deviceWidth } from '../../utils/deviceProperties';

const Card = ({ children, style }) => {
  return <View style={[styles.card, style]}>{children}</View>;
};
export default Card;

const styles = StyleSheet.create({
  card: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 14,
    marginTop: deviceWidth < 380 ? 18 : 36,
    marginHorizontal: 24,
    backgroundColor: Colors.primary800,
    borderRadius: 8,
    elevation: 8,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    shadowOpacity: 0.25,
  },
});
