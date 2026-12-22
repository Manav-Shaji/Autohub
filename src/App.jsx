import { useSelector, useDispatch } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";

import Home from "./pages/Home";
import CarDetails from "./pages/CarDetails";
import Favourites from "./pages/Favourites";
import CompareCars from "./components/CompareCars";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import Protect from "./utils/Protect";
import Unauthorized from "./pages/Unauthorized";

import DealerLayout from "./Layouts/DealerLayout.jsx";
import GarageLayout from "./Layouts/GarageLayout.jsx";
import DealerDashboard from "./Admin/DealerDashboard.jsx";
import ManageAccounts from "./Admin/ManageAccounts.jsx";
import ManageCars from "./Admin/ManageCars.jsx";
import GarageDashboard from "./User/GarageDashboard.jsx";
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
    const isFavourite = favourites.includes(carId);
    dispatch(carFavoriteToggled(carId));
    if (isFavourite) {
      toast.info("Car removed from favourites.");
    } else {
      toast.success("Car added to favourites.");
    }
  };

  const toggleCompare = (carId) => {
    if (!compareIds.includes(carId) && compareIds.length >= 3) {
      toast.error("You can compare up to 3 cars.");
      return;
    }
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
      <ToastContainer position="top-right" autoClose={2000} />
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
        <Route path="/unauthorized" element={<Unauthorized />} />
        <Route element={<Protect allowedRoles={["user", "seller", "admin"]} />}>
          <Route element={<GarageLayout />}>
            <Route path="/garage" element={<Navigate to="/garage/dashboard" replace />} />
            <Route path="/garage/dashboard" element={<GarageDashboard />} />
          </Route>
        </Route>
        <Route element={<Protect allowedRoles={["admin", "seller"]} />}>
          <Route element={<DealerLayout />}>
            <Route
              path="/dashboard"
              element={<DealerDashboard cars={cars} />}
            />
            <Route
              path="/cars/manage"
              element={<ManageCars cars={cars} />}
            />
            <Route path="/cars/add" element={<ManageCars cars={cars} />} />
            <Route
              path="/cars/edit/:id"
              element={<ManageCars cars={cars} />}
            />
            <Route path="/admin" element={<Navigate to="/dashboard" replace />} />
            <Route element={<Protect allowedRoles={["admin"]} />}>
              <Route path="/admin/accounts" element={<ManageAccounts />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
