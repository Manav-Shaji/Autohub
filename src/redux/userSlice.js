import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@autohub.demo";

function getUserKey(state) {
  return state.currentUser?.email || "guest";
}

const userSlice = createSlice({
  name: "user",
  initialState: {
    accounts: [],
    currentUser: null,
    favoritesByUser: {},
    compareByUser: {},
  },
  reducers: {
    userRegistered(state, action) {
      state.accounts.push({
        ...action.payload,
        role: action.payload.email === DEMO_ADMIN_EMAIL ? "admin" : "user",
      });
    },
    userLoggedIn(state, action) {
      state.currentUser = action.payload;
    },
    userLoggedOut(state) {
      state.currentUser = null;
    },
    carFavoriteToggled(state, action) {
      const key = getUserKey(state);
      const favorites = state.favoritesByUser[key] || [];
      state.favoritesByUser[key] = favorites.includes(action.payload)
        ? favorites.filter((id) => id !== action.payload)
        : [...favorites, action.payload];
    },
    carCompareToggled(state, action) {
      const key = getUserKey(state);
      const compareIds = state.compareByUser[key] || [];
      if (compareIds.includes(action.payload)) {
        state.compareByUser[key] = compareIds.filter(
          (id) => id !== action.payload,
        );
      } else if (compareIds.length < 3) {
        state.compareByUser[key] = [...compareIds, action.payload];
      }
    },
    carCompareRemoved(state, action) {
      const key = getUserKey(state);
      state.compareByUser[key] = (state.compareByUser[key] || []).filter(
        (id) => id !== action.payload,
      );
    },
    carCompareCleared(state) {
      state.compareByUser[getUserKey(state)] = [];
    },
  },
});

export const {
  userRegistered,
  userLoggedIn,
  userLoggedOut,
  carFavoriteToggled,
  carCompareToggled,
  carCompareRemoved,
  carCompareCleared,
} = userSlice.actions;
export default userSlice.reducer;
