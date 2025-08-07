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
  isNewUser: null,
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

    setNewUser: (state, action: PayloadAction<Partial<LoginState>>) => {
        state.isNewUser=action.payload.isNewUser;
    },
  },
});

export const { login,setNewUser } = loginSlice.actions;

export default loginSlice.reducer;
