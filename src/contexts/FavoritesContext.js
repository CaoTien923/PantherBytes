import React, { createContext, useContext, useState } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const addToFavorites = (career) => {
    setFavorites(prev => {

      if (prev.some(fav => fav.id === career.id)) {
        return prev;
      }
      return [...prev, career];
    });
  };

  const removeFromFavorites = (careerId) => {
    setFavorites(prev => prev.filter(fav => fav.id !== careerId));
  };

  const isFavorite = (careerId) => {
    return favorites.some(fav => fav.id === careerId);
  };

  return (
    <FavoritesContext.Provider value={{ 
      favorites, 
      addToFavorites, 
      removeFromFavorites, 
      isFavorite 
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
