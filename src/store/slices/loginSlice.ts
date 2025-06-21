import { createSlice, PayloadAction } from "@reduxjs/toolkit";

enum LOGIN_STATE {
  LOGIN_VERIFIED = "LOGIN_VERIFIED",
}

interface LoginState {
  mobileNumber: string;
  deviceId: string;
  isNewUser: boolean;
  token: string;
  stage: string;
}

const initialState: LoginState = {
  mobileNumber: "",
  deviceId: "",
  isNewUser: false,
  token: "",
  stage: "LOGIN_VERIFIED",
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginState>) => {
      state = action.payload;
    },

    setNewUser: (state, action: PayloadAction<LoginState>) => {
        state.isNewUser=action.payload.isNewUser;
    },
  },
});

export const { login } = loginSlice.actions;

export default loginSlice.reducer;
