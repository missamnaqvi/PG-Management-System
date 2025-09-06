import { createSlice } from "@reduxjs/toolkit";
import { getTodos } from "../actions/userActions";

const initialState = {
  user: null,
  isAuthenticated: false,
  error: null,
  loading: true,
};

const authReducer = createSlice({
  name: "auth",
  initialState,
  reducers: {
    // Set authenticated user
    setUser(state, action) {
      const {
        user,
        isAuthenticated,
        loading = false,
        error = null,
      } = action?.payload || {};

      // console.log("🔄 Reducer: setUser");
      // console.log("🧑‍💻 User:", user);
      // console.log("✅ Authenticated:", isAuthenticated);
      // console.log("📦 Payload:", action?.payload);

      state.user = user;
      state.isAuthenticated = isAuthenticated;
      state.loading = loading;
      state.error = error;
    },
    // Clear user on logout
    logOutUser(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
    setError(state, action) {
      state.error = action.payload;
    },
    setLoading(state, action) {
      state.loading = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle getTodos actions
      .addCase(getTodos.pending, (state) => {
        state.loading = true;
        state.error = null; // Clear any previous errors
      })
      .addCase(getTodos.fulfilled, (state, action) => {
        state.loading = false;
        state.todos = action.payload;
      })
      .addCase(getTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error?.message || "Failed to fetch todos";
      });
  },
});

// Export actions
export const { setUser, logOutUser, setError, setLoading } =
  authReducer.actions;

// Export reducer
export default authReducer.reducer;
