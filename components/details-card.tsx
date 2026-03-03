import { BaseColors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { StyleSheet, Text, View } from 'react-native';

const DetailsCard = ({
  title,
  description,
}: {
  title: string;
  description: string;
}) => {
  return (
    <View style={styles.container}>
      <Text style={typography.bodyS}>{title}</Text>
      <Text style={typography.h4}>{description}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 66,
    flex: 1,
    overflow: 'hidden',
    backgroundColor: BaseColors.neutralLightLight,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderRadius: 16,
  },
});

export default DetailsCard;
