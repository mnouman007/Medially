import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentNotificationsData: [],
  loading: false,
  error: null,
};

export const getNotificationsData = createAsyncThunk(
  'notifications',
  async (_, {rejectWithValue}) => {
    try {
      let response = await API.gettingNotifications(1, 100);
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

export const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder

      .addCase(getNotificationsData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getNotificationsData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentNotificationsData = action.payload;
      })
      .addCase(getNotificationsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentNotificationsData = [];
      });
  },
});

export const {} = notificationsSlice.actions;
export default notificationsSlice.reducer;
