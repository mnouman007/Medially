import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentExploreData: [],
  loading: false,
  error: null,
};

export const getExploreData = createAsyncThunk(
  'explore',
  async (_, { rejectWithValue }) => {
    try {
      let response = await API.gettingExplore();
      if (response?.status === 200) {
      
        return response.data;
      } else {
        return rejectWithValue('Unexpected response status');
      }
    } catch (error) {
      return rejectWithValue(error.message || 'An error occurred');
    }
  },
);

export const exploreSlice = createSlice({
  name: 'explore',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getExploreData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getExploreData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentExploreData = action.payload;
      })
      .addCase(getExploreData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentExploreData = [];
      });
  },
});

export const {} = exploreSlice.actions;
export default exploreSlice.reducer;
