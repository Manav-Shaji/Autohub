import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./themeSlice.js";
import userReducer from "./userSlice.js";
import cars from "../data/cars.js";
import carsReducer from "./carsSlice.js";

const USER_STORAGE_KEY = "autohub-user-state";
const SESSION_STORAGE_KEY = "autohub-user";
const CARS_STORAGE_KEY = "autohub-cars";

function loadUserState(availableCars) {
  try {
    const savedState = localStorage.getItem(USER_STORAGE_KEY);
    const parsedState = savedState ? JSON.parse(savedState) : {};
    const accounts = Array.isArray(parsedState.accounts)
      ? parsedState.accounts.filter(
          (account) =>
            account &&
            typeof account.email === "string" &&
            typeof account.password === "string",
        )
      : [];
    const savedEmail = localStorage.getItem(SESSION_STORAGE_KEY);
    const account = accounts.find((item) => item.email === savedEmail);
    const validIds = new Set(availableCars.map((car) => car.id));
    const favoritesByUser = loadIdMap(parsedState.favoritesByUser, validIds);
    const compareByUser = loadIdMap(parsedState.compareByUser, validIds, 3);

    return {
      accounts,
      currentUser: account
        ? { name: account.name, email: account.email, role: account.role || "user" }
        : null,
      favoritesByUser: {
        ...favoritesByUser,
        guest: favoritesByUser.guest
          ? favoritesByUser.guest
          : loadLegacyIds("autohub-favourites", validIds),
      },
      compareByUser: {
        ...compareByUser,
        guest: compareByUser.guest
          ? compareByUser.guest
          : loadLegacyIds("autohub-compare", validIds).slice(0, 3),
      },
    };
  } catch (error) {
    console.error("Could not read AutoHub account data.", error);
    return {
      accounts: [],
      currentUser: null,
      favoritesByUser: {},
      compareByUser: {},
    };
  }
}

function loadIdMap(value, validIds, limit = Infinity) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};

  return Object.fromEntries(
    Object.entries(value)
      .filter(([, ids]) => Array.isArray(ids))
      .map(([key, ids]) => [
        key,
        [...new Set(ids.filter((id) => validIds.has(id)))].slice(0, limit),
      ]),
  );
}

function loadLegacyIds(storageKey, validIds) {
  const savedIds = localStorage.getItem(storageKey);
  if (!savedIds) return [];
  const parsedIds = JSON.parse(savedIds);
  return Array.isArray(parsedIds)
    ? [...new Set(parsedIds.filter((id) => validIds.has(id)))]
    : [];
}

function loadCars() {
  try {
    const savedCars = localStorage.getItem(CARS_STORAGE_KEY);
    if (!savedCars) return cars;
    const parsedCars = JSON.parse(savedCars);
    if (!Array.isArray(parsedCars)) {
      throw new TypeError("Saved AutoHub listings must be a list.");
    }
    return parsedCars.filter(
      (car) =>
        car &&
        Number.isSafeInteger(car.id) &&
        typeof car.make === "string" &&
        typeof car.model === "string" &&
        Number.isFinite(car.price) &&
        Number.isFinite(car.year),
    );
  } catch (error) {
    console.error("Could not read AutoHub listings.", error);
    return cars;
  }
}

const initialCars = loadCars();
const initialUserState = loadUserState(initialCars);

const store = configureStore({
  reducer: {
    theme: themeReducer,
    user: userReducer,
    cars: carsReducer,
  },
  preloadedState: { user: initialUserState, cars: initialCars },
});

let currentTheme = store.getState().theme.mode;
document.documentElement.dataset.theme = currentTheme;

store.subscribe(() => {
  const { mode } = store.getState().theme;
  try {
    localStorage.setItem("autohub-theme", mode);
    localStorage.setItem(CARS_STORAGE_KEY, JSON.stringify(store.getState().cars));
    const userState = store.getState().user;
    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify({
        accounts: userState.accounts,
        favoritesByUser: userState.favoritesByUser,
        compareByUser: userState.compareByUser,
      }),
    );
    if (userState.currentUser) {
      localStorage.setItem(SESSION_STORAGE_KEY, userState.currentUser.email);
    } else {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    }
  } catch (error) {
    console.error("Could not save AutoHub application state.", error);
  }

  if (mode !== currentTheme) {
    currentTheme = mode;
    document.documentElement.dataset.theme = mode;
  }
});

export default store;
