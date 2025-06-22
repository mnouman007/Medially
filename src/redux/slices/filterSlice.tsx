import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentFilterData: [],
  loading: false,
  error: null,
};

export const getFilterData = createAsyncThunk(
  'filter',
  async (_, { rejectWithValue }) => {
    try {
       let response = await API.getFilters();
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

export const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getFilterData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getFilterData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentFilterData = action.payload;
      })
      .addCase(getFilterData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentFilterData = [];
      });
  },
});

export const {} = filterSlice.actions;
export default filterSlice.reducer;
