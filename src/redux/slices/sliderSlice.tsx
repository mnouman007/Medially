import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentSliderData: [],
  loading: false,
  error: null,
};

export const getSliderData = createAsyncThunk(
  'slider',
  async (_, { rejectWithValue }) => {
    try {
      let response = await API.getUserFilters();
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

export const sliderSlice = createSlice({
  name: 'slider',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getSliderData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getSliderData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentSliderData = action.payload;
      })
      .addCase(getSliderData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentSliderData = [];
      });
  },
});

export const {} = sliderSlice.actions;
export default sliderSlice.reducer;
