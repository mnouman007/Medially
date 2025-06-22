import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentMatchDetailData: [],
  loading: false,
  error: null,
};

export const getMatchDetailData = createAsyncThunk(
  'matchDetail',
  async ({id}: {id: string}, {rejectWithValue}) => {
    try {
      let response = await API.gettingMatchDetail(id);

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

export const matchDetailSlice = createSlice({
  name: 'matchDetail',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getMatchDetailData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getMatchDetailData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentMatchDetailData = action.payload;
      })
      .addCase(getMatchDetailData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentMatchDetailData = [];
      });
  },
});

export const {} = matchDetailSlice.actions;
export default matchDetailSlice.reducer;
