import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CarDetails from "./pages/CarDetails";
import Favourites from "./pages/Favourites";
import CompareCars from "./components/CompareCars";

import cars from "./data/cars";

function App() {
  const [favourites, setFavourites] = useState([]);

  const [compareIds, setCompareIds] = useState([]);

  const toggleFavourite = (carId) => {
    setFavourites((previous) =>
      previous.includes(carId)
        ? previous.filter((id) => id !== carId)
        : [...previous, carId],
    );
  };

  const toggleCompare = (carId) => {
    setCompareIds((previous) => {
      if (previous.includes(carId)) {
        return previous.filter((id) => id !== carId);
      }

      if (previous.length >= 3) {
        return previous;
      }

      return [...previous, carId];
    });
  };

  const removeCompare = (carId) => {
    setCompareIds((previous) => previous.filter((id) => id !== carId));
  };

  const clearCompare = () => {
    setCompareIds([]);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />

        <Route
          path="/car/:id"
          element={
            <CarDetails
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />

        <Route
          path="/favourites"
          element={
            <Favourites
              cars={cars}
              favourites={favourites}
              onToggleFavourite={toggleFavourite}
              compareIds={compareIds}
              onToggleCompare={toggleCompare}
            />
          }
        />

        <Route
          path="/compare"
          element={
            <CompareCars
              cars={cars}
              compareIds={compareIds}
              onRemove={removeCompare}
              onClear={clearCompare}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
