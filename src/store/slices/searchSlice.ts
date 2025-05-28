
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface SearchState {
  searchTerm: string;
  searchResults: any[];
  searchHistory: string[];
  isSearching: boolean;
}

const initialState: SearchState = {
  searchTerm: '',
  searchResults: [],
  searchHistory: [],
  isSearching: false,
};

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setSearchResults: (state, action: PayloadAction<any[]>) => {
      state.searchResults = action.payload;
    },
    addToSearchHistory: (state, action: PayloadAction<string>) => {
      if (!state.searchHistory.includes(action.payload)) {
        state.searchHistory.push(action.payload);
      }
    },
    setIsSearching: (state, action: PayloadAction<boolean>) => {
      state.isSearching = action.payload;
    },
    clearSearch: (state) => {
      state.searchTerm = '';
      state.searchResults = [];
      state.isSearching = false;
    },
  },
});

export const { 
  setSearchTerm, 
  setSearchResults, 
  addToSearchHistory,
  setIsSearching,
  clearSearch 
} = searchSlice.actions;

export default searchSlice.reducer;
