// FavouriteContest.js
import { createContext, useState } from "react";

export const FavouriteContext = createContext();

export const FavouriteProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const addToFavourite = (item) => {
    setFavourites((prev) => [...prev, item]);
  };

  const removeFromFavourite = (id) => {
    setFavourites((prev) => prev.filter((p) => p.id !== id));
  };

  const toggleFavourite = (item) => {
    const exists = favourites.some((fav) => fav.id === item.id);

    if (exists) {
      removeFromFavourite(item.id);
    } else {
      addToFavourite(item);
    }
  };

  return (
    <FavouriteContext.Provider
      value={{
        favourites,
        addToFavourite,
        removeFromFavourite,
        toggleFavourite,
      }}
    >
      {children}
    </FavouriteContext.Provider>
  );
};
