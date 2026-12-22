import { createSlice } from "@reduxjs/toolkit";

export const DEMO_ADMIN_EMAIL = "admin@autohub.demo";
export const USER_ROLES = ["admin", "seller", "user"];
export const USER_STATUSES = ["Active", "Inactive"];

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
        status: "Active",
      });
    },
    userLoggedIn(state, action) {
      state.currentUser = action.payload;
    },
    userLoggedOut(state) {
      state.currentUser = null;
    },
    changeUserRole(state, action) {
      const { email, role } = action.payload;
      if (!USER_ROLES.includes(role) || email === DEMO_ADMIN_EMAIL) {
        return;
      }
      const account = state.accounts.find((item) => item.email === email);
      if (!account) {
        return;
      }
      account.role = role;
      if (state.currentUser?.email === email) {
        state.currentUser.role = role;
      }
    },
    changeUserStatus(state, action) {
      const { email, status } = action.payload;
      if (!USER_STATUSES.includes(status) || email === DEMO_ADMIN_EMAIL) {
        return;
      }
      const account = state.accounts.find((item) => item.email === email);
      if (!account || account.role === "admin") {
        return;
      }
      account.status = status;
      if (state.currentUser?.email === email) {
        if (status === "Inactive") {
          state.currentUser = null;
        } else {
          state.currentUser.status = status;
        }
      }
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
  changeUserRole,
  changeUserStatus,
  carFavoriteToggled,
  carCompareToggled,
  carCompareRemoved,
  carCompareCleared,
} = userSlice.actions;
export default userSlice.reducer;
