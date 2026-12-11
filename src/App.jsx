import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import CarDetails from "./pages/CarDetails";
import Favourites from "./pages/Favourites";
import CompareCars from "./components/CompareCars";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";

import Admin from "./pages/Admin";
import {
  carCompareCleared,
  carCompareRemoved,
  carCompareToggled,
  carFavoriteToggled,
} from "./redux/userSlice.js";

function App() {
  const dispatch = useDispatch();
  const cars = useSelector((state) => state.cars);
  const user = useSelector((state) => state.user.currentUser);
  const userKey = user?.email || "guest";
  const favourites = useSelector(
    (state) => state.user.favoritesByUser[userKey] || [],
  );
  const compareIds = useSelector(
    (state) => state.user.compareByUser[userKey] || [],
  );

  const toggleFavourite = (carId) => {
    dispatch(carFavoriteToggled(carId));
  };

  const toggleCompare = (carId) => {
    dispatch(carCompareToggled(carId));
  };

  const removeCompare = (carId) => {
    dispatch(carCompareRemoved(carId));
  };

  const clearCompare = () => {
    dispatch(carCompareCleared());
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Home
              cars={cars}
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
              cars={cars}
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
        <Route path="/login" element={<Auth />} />
        <Route path="/register" element={<Auth />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<Admin cars={cars} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
