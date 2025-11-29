import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { act } from "react";

enum LOGIN_STATE {
  LOGIN_VERIFIED = "LOGIN_VERIFIED",
}

interface LoginState {
  mobileNumber: string;
  deviceId: string;
  isNewUser: boolean;
  token: string;
  stage: string;
  signupMobile: string;
  previousDetails:any;
}

// interface SignUpState {
//   signupMobile: string;
// }

const initialState: LoginState = {
  mobileNumber: "",
  deviceId: "",
  isNewUser: null,
  token: "",
  stage: null,
  signupMobile: "",
  previousDetails:null
};

// const signUpState: SignUpState = {
//   mobileNumber: "",
// };

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    login: (state, action: PayloadAction<LoginState>) => {
      state = action.payload;
    },

    setNewUser: (state, action: PayloadAction<Partial<LoginState>>) => {
      console.log(action.payload.isNewUser)
      state.isNewUser = action.payload.isNewUser;
    },

    setSignUp: (state, action: PayloadAction<Partial<LoginState>>) => {
      state.signupMobile = action.payload.signupMobile;
    },
    setStage:(state,action:PayloadAction<Partial<LoginState>>)=>{
      state.stage=action.payload.stage;
    },
    setDetails:(state,action:PayloadAction<Partial<LoginState>>)=>{
      console.log(action.payload)
      state.previousDetails=action.payload.previousDetails;
      state.mobileNumber=action.payload.mobileNumber;
    },
  },
});

export const { login, setNewUser, setSignUp ,setStage,setDetails} = loginSlice.actions;

export default loginSlice.reducer;
