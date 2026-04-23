import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Colors from '../../constants/colors';

const Button = ({
  children,
  style,
  pressedStyle,
  textStyle,
  textPressedStyle,
  onPress,
}) => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <View
      style={[
        styles.container,
        isPressed && styles.pressedContainer,
        style,
        isPressed && pressedStyle,
      ]}
    >
      <Pressable
        onPress={onPress}
        style={({ pressed }) => {
          setIsPressed(pressed);
        }}
      >
        <Text
          style={[
            styles.text,
            isPressed && styles.pressedText,
            textStyle,
            isPressed && textPressedStyle,
          ]}
        >
          {children}
        </Text>
      </Pressable>
    </View>
  );
};
export default Button;

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary500,
    borderRadius: 28,
    paddingVertical: 8,
    paddingHorizontal: 16,
    margin: 4,
    elevation: 2,
  },

  pressedContainer: {
    backgroundColor: Colors.primary600,
  },

  text: {
    color: 'white',
    textAlign: 'center',
  },

  pressedText: {
    fontSize: 15,
  },
});
