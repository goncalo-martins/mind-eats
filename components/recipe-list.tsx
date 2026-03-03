import { BaseColors } from '@/constants/colors';
import { typography } from '@/constants/typography';
import { IRecipe } from '@/types/recipe';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import RecipeCard from './recipe-card';

const RecipeList = ({
  items,
  isLoading,
}: {
  items: IRecipe[];
  isLoading: boolean;
}) => {
  if (isLoading && items.length === 0) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size='large' color={BaseColors.highlightDarkest} />
      </View>
    );
  }
  return (
    <FlatList
      numColumns={2}
      style={styles.container}
      data={items}
      renderItem={({ item }) => <RecipeCard item={item} />}
      keyExtractor={(item, index) => index.toString()}
      refreshing={isLoading}
    />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...typography.h1,
    paddingBottom: 16,
  },
  description: {
    ...typography.bodyM,
    paddingTop: 12,
  },
  searchText: {
    ...typography.bodyM,
    fontWeight: '700',
  },
});

export default RecipeList;
