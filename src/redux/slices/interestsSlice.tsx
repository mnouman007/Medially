import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { API } from "@src/services/Api";



const initialState = {
  currentInterestsData: [],
  loading: false,
  error: null,
};

export const getInterestsData = createAsyncThunk(
  "interests",
  async (_, { rejectWithValue }) => {
    try {
      let response = await API.gettingInterests();
      
      if (response?.status === 200) {
       
        return response.data;
      } else {
        return rejectWithValue("Unexpected response status");
      }
    } catch (error) {
      return rejectWithValue(error.message || "An error occurred");
    }
  }
);

export const InterestsSlice = createSlice({
  name: "interests",
  initialState,
  reducers: {
   
  },
  extraReducers(builder) {

    builder
      .addCase(getInterestsData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getInterestsData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentInterestsData = action.payload;
      })
      .addCase(getInterestsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentInterestsData = [];
      });

  },
});

export const {  } = InterestsSlice.actions;
export default InterestsSlice.reducer;
