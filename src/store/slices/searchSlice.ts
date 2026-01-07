import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface SearchState {
  searchTerm: string;
  searchResults: any[];
  searchHistory: string[];
  isSearching: boolean;
  isSearch: boolean;
  isSkeleton: boolean;
  reqId:string;

}

const initialState: SearchState = {
  searchTerm: "",
  searchResults: [],
  searchHistory: [],
  isSearching: false,
  isSearch: false,
  isSkeleton: false,
  reqId:"",
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSearchResults: (state, action: PayloadAction<any[]>) => {
      console.log(action)
      state.searchResults = action.payload;
    },

    setReqId:(state, action: PayloadAction<string>)=>{
      state.reqId=action.payload;
    },
    addToSearchHistory: (state, action: PayloadAction<string>) => {
      if (!state.searchHistory.includes(action.payload)) {
        state.searchHistory.push(action.payload);
      }
    },
    setIsSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
    },
    setIsSkeleton: (state, action: PayloadAction<boolean>) => {
      state.isSkeleton = action.payload;
    },
     setIsSearch: (state, action: PayloadAction<boolean>) => {
      state.isSearch = action.payload;
    },
    clearSearch: (state) => {
      state.searchTerm = "";
      state.searchResults = [];
      state.isSearching = false;
    },
  },
});

export const {
  setSearchTerm,
  setSearchResults,
  setReqId,
  addToSearchHistory,
  setIsSearching,
  clearSearch,
  setIsSkeleton,
  setIsSearch
} = searchSlice.actions;

export default searchSlice.reducer;
