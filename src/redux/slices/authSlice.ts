import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
  user: any | null;
  token: string | null;
  isAuthenticated: boolean;
  role: string | null;
  permissions: string[];
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
  role: null,
  permissions: [],
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<{ user: any; token: string; role?: string; permissions?: string[] }>) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.role = action.payload.role || null;
      state.permissions = action.payload.permissions || [];
      state.isAuthenticated = true;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      state.role = null;
      state.permissions = [];
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;