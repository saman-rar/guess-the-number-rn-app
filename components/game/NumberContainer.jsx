import { StyleSheet, Text, View } from 'react-native';
import Colors from '../../constants/colors';
import { deviceWidth } from '../../utils/deviceProperties';

const NumberContainer = ({ children, style, textStyle }) => {
  return (
    <View
      style={{
        ...styles.container,
        ...style,
      }}
    >
      <Text
        style={{
          ...styles.text,
          ...textStyle,
        }}
      >
        {children}
      </Text>
    </View>
  );
};
export default NumberContainer;

const styles = StyleSheet.create({
  container: {
    borderWidth: 4,
    borderColor: Colors.accent500,
    padding: deviceWidth < 380 ? 12 : 24,
    margin: deviceWidth < 380 ? 12 : 24,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  text: {
    color: Colors.accent500,
    fontSize: deviceWidth < 380 ? 25 : 36,
    fontWeight: 'bold',
  },
});
