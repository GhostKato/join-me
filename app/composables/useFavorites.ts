import { useStorage } from "@vueuse/core";

export const useFavorites = () => {
  const favoriteIds = useStorage<string[]>("joinme-favorites", []);

  const isFavorite = (id: string) => favoriteIds.value.includes(id);

  const toggleFavorite = (id: string) => {
    if (isFavorite(id)) {
      favoriteIds.value = favoriteIds.value.filter((item) => item !== id);
    } else {
      favoriteIds.value.push(id);
    }
  };

  return {
    favoriteIds,
    isFavorite,
    toggleFavorite,
  };
};
