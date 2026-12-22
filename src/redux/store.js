import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import cars from "../data/cars.js";
import carsReducer from "./carsSlice.js";

const USER_STORAGE_KEY = "autohub-user-state";
const SESSION_STORAGE_KEY = "autohub-user";
const CARS_STORAGE_KEY = "autohub-cars";
const LEGACY_FAVOURITES_KEY = "autohub-favourites";
const LEGACY_COMPARE_KEY = "autohub-compare";

export function loadFromStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
}
const savedUserState = loadFromStorage(USER_STORAGE_KEY, {
  accounts: [], favoritesByUser: {}, compareByUser: {},
});
const initialCars = loadFromStorage(CARS_STORAGE_KEY, cars);
const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
const account = savedUserState.accounts.find((savedAccount) => savedAccount.email === savedEmail);
const favoritesByUser = {
  ...(savedUserState.favoritesByUser || {}),
  guest: savedUserState.favoritesByUser?.guest || loadFromStorage(LEGACY_FAVOURITES_KEY, []),
};
const compareByUser = {};
for (const email in savedUserState.compareByUser || {}) {
  const savedIds = savedUserState.compareByUser[email];
  const validIds = [];
  for (const id of savedIds) {
    const carExists = initialCars.find((car) => car.id === id);
    if (carExists && !validIds.includes(id)) {
      validIds.push(id);
    }
  }
  compareByUser[email] = validIds.slice(0, 3);
}
if (!compareByUser.guest) {
  const legacyCompareIds = loadFromStorage(LEGACY_COMPARE_KEY, []);
  const validLegacyIds = [];
  for (const id of legacyCompareIds) {
    const carExists = initialCars.find((car) => car.id === id);
    if (carExists && !validLegacyIds.includes(id)) {
      validLegacyIds.push(id);
    }
  }
  compareByUser.guest = validLegacyIds.slice(0, 3);
}
const initialUserState = {
  ...savedUserState,
  accounts: (savedUserState.accounts || []).map((savedAccount) => ({
    ...savedAccount,
    status: savedAccount.status === "Inactive" ? "Inactive" : "Active",
  })),
  currentUser:
    account && account.status !== "Inactive"
      ? {
          name: account.name,
          email: account.email,
          role: account.role || "user",
          status: account.status || "Active",
        }
      : null,
  favoritesByUser,
  compareByUser,
};
const store = configureStore({
  reducer: { theme: themeReducer, user: userReducer, cars: carsReducer },
  preloadedState: { user: initialUserState, cars: initialCars },
});
let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;
store.subscribe(() => {
  const state = store.getState();
  const { mode } = state.theme;
  const { accounts, currentUser, favoritesByUser, compareByUser } = state.user;

  localStorage.setItem("autohub-theme", mode);
  localStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(state.cars));
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify({ accounts, favoritesByUser, compareByUser }));
  if (currentUser) {
    localStorage.setItem(SESSION_STORAGE_KEY, currentUser.email);
  } else {
    localStorage.removeItem(SESSION_STORAGE_KEY);
  }

  if (mode !== currentTheme) {
    currentTheme = mode;
    document.documentElement.dataset.theme = mode;
  }
});

export default store;
