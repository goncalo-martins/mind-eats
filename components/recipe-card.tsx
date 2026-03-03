import { BaseColors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { IRecipe } from '@/types/recipe';
import { useRouter } from 'expo-router';
import { Image, Pressable, StyleSheet, Text } from 'react-native';

const RecipeCard = ({ item }: { item: IRecipe }) => {
  const router = useRouter();
  console.log('ITEM', JSON.stringify(item));
  return (
    <Pressable
      style={styles.container}
      onPress={() =>
        router.push({
          pathname: 'recipe-details',
          params: { recipe: JSON.stringify(item) },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.mealImage} />
      <Text style={styles.mealType}>
        {item.mealType.join(', ').toUpperCase()}
      </Text>
      <Text numberOfLines={2} style={styles.mealName}>
        {item.name}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, marginBottom: 20.67 },
  mealImage: {
    width: '100%',
    height: 136,
    borderRadius: 16,
  },
  mealType: {
    marginTop: 16,
    ...typography.captionM,
    color: BaseColors.hightlightDark,
  },
  mealName: {
    marginTop: 6,
    ...typography.h3,
    color: BaseColors.neutralDarkDarkest,
    marginBottom: 8,
  },
});

export default RecipeCard;
