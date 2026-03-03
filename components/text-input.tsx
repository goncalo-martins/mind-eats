import { BaseColors } from '@/constants/colors';
import { StyleSheet, TextInput, View } from 'react-native';

const Input = ({
  placeholder,
  leftIcon,
}: {
  placeholder?: string;
  leftIcon?: React.ReactNode;
}) => {
  return (
    <View style={styles.container}>
      {leftIcon}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor={BaseColors.neutralDarkLightest}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 49,
    backgroundColor: BaseColors.neutralLightLightest,
    paddingHorizontal: 16,
    borderRadius: 24,
    gap: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    color: BaseColors.neutralDarkDarkest,
  },
});

export default Input;
