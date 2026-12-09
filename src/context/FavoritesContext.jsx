
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("pixel-vault-favorites");

    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  useEffect(() => {
    localStorage.setItem(
      "pixel-vault-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function addFavorite(game) {
    setFavorites((currentFavorites) => {
      const alreadyFavorite = currentFavorites.some(
        (favorite) => favorite.id === game.id
      );

      if (alreadyFavorite) return currentFavorites;

      return [...currentFavorites, game];
    });
  }

  function removeFavorite(gameId) {
    setFavorites((currentFavorites) =>
      currentFavorites.filter((game) => game.id !== gameId)
    );
  }

  function toggleFavorite(game) {
    const alreadyFavorite = favorites.some(
      (favorite) => favorite.id === game.id
    );

    if (alreadyFavorite) {
      removeFavorite(game.id);
    } else {
      addFavorite(game);
    }
  }

  function isFavorite(gameId) {
    return favorites.some((game) => game.id === gameId);
  }

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        toggleFavorite,
        isFavorite,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
