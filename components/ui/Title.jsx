import { StyleSheet, Text, Platform } from 'react-native';

const Title = ({ children, style }) => {
  return <Text style={[styles.title, style]}>{children}</Text>;
};
export default Title;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    // borderWidth: Platform.OS === 'android' ? 2 : 0,
    borderWidth: Platform.select({ ios: 0, android: 2 }),
    borderColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 5,
    maxWidth: '80%',
    width: 300,
  },
});
