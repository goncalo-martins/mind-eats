import { fetchRecipes } from '@/api/recipes';
import { IRecipe } from '@/types/recipe';
import { createContext, ReactNode, useContext, useState } from 'react';

interface IRecipesContextProps {
  recipes: IRecipe[];
  isLoading: boolean;
  fetchAllRecipes: () => Promise<void>;
}

const RecipesContext = createContext<IRecipesContextProps | undefined>(
  undefined,
);

export const RecipesProvider = ({ children }: { children: ReactNode }) => {
  const [recipes, setRecipes] = useState<IRecipe[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchAllRecipes = async () => {
    setIsLoading(true);
    try {
      const data = await fetchRecipes();
      setRecipes(data.recipes);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <RecipesContext.Provider
      value={{
        recipes,
        isLoading,
        fetchAllRecipes,
      }}
    >
      {children}
    </RecipesContext.Provider>
  );
};

export const useRecipes = () => {
  const context = useContext(RecipesContext);
  if (!context)
    throw new Error('useRecipes must be used within a RecipesProvider');
  return context;
};
