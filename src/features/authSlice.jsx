import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    isAuthenticate: false,
  },
  reducers: {
    addUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticate = true;
    },
    removeUser: (state) => {
      ((state.user = null), (state.isAuthenticate = false));
    },
  },
});

export const { addUser, removeUser } = authSlice.actions;

export default authSlice.reducer;
