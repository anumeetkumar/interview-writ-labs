import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "userDetails",
  initialState: {
    userData: [],
  },
  reducers: {
    addUser: (state, action) => {
      state.userData = [...state.userData, action.payload];
    },
    deletesuer: (state, action) => {
      state.userData = state.userData.filter((d) => d.id !== action.payload);
    },
    editUser: (state, action) => {
      state.userData = state.userData.map((d) => {
        if (d.id === action.payload.id) {
          return action.payload;
        }
        return d;
      });
    },
  },
});

export default userSlice.reducer;

export const { addUser, deletesuer,editUser } = userSlice.actions;
