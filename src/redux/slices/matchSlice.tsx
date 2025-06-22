import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { API } from "@src/services/Api";



const initialState = {
  currentMatchData: [],
  loading: false,
  error: null,
};

export const getMatchData = createAsyncThunk(
  "match",
  async (_, { rejectWithValue }) => {
    try {
      const response = await API.gettingMatch();
      if (response?.status === 200) {
        return response.data;
      } else {
        return rejectWithValue("Unexpected response status");
      }
    } catch (error) {
      if (error?.response?.data?.message === 'Unauthorized') {
        return rejectWithValue("Unauthorized");
      }
      return rejectWithValue(error.message || "An error occurred");
    }
  }
  
);

export const matchSlice = createSlice({
  name: "match",
  initialState,
  reducers: {
    updateMatchData: (state, action) => {
      state.currentMatchData = action.payload?.data;
      return state;
    },
   
  },
  extraReducers(builder) {

    builder
      .addCase(getMatchData.pending, (state, action) => {

        state.loading = true;
      })
      .addCase(getMatchData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentMatchData = action.payload;
      })
      .addCase(getMatchData.rejected, (state, action) => {

        state.loading = false;
        state.error = action.payload;
        state.currentMatchData = [];
      });

  },
});

export const {updateMatchData  } = matchSlice.actions;
export default matchSlice.reducer;
