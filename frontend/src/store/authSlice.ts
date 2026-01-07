import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import AuthService from "../services/auth.service";
import { User } from "../types";

const user = AuthService.getCurrentUser();

interface AuthState {
    user: User | null;
    isLoggedIn: boolean;
}

const initialState: AuthState = user
    ? { isLoggedIn: true, user }
    : { isLoggedIn: false, user: null };

export const logout = createAsyncThunk("auth/logout", async () => {
    AuthService.logout();
});

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.isLoggedIn = true;
            state.user = action.payload.user;
        },
        loginFail: (state) => {
            state.isLoggedIn = false;
            state.user = null;
        },
        logout: (state) => {
            state.isLoggedIn = false;
            state.user = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(logout.fulfilled, (state) => {
            state.isLoggedIn = false;
            state.user = null;
        });
    },
});

export const { loginSuccess, loginFail } = authSlice.actions;
export default authSlice.reducer;
