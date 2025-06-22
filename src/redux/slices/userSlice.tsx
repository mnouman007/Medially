import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';
import {API} from '../../services/Api';

const initialState = {
  currentUserData: {},
  loading: false,
  error: null,
};

export const getUsersData = createAsyncThunk(
  'users',
  async (_, {rejectWithValue}) => {
    try {
      let response = await API.gettingImage();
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

export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    updateUserState: (state, action) => {
      state.currentUserData = action.payload?.data;
      return state;
    },
    resetUserState: (state, action) => {
      state.currentUserData = {};
      return state;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getUsersData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(
        getUsersData.fulfilled,
        (state, action: PayloadAction<UserData>) => {
          state.loading = false;
          state.error = null;
          state.currentUserData = action.payload;
        },
      )
      .addCase(getUsersData.rejected, (state, action: PayloadAction<any>) => {
        state.loading = false;
        state.error = action.payload;
        state.currentUserData = {};
      });
  },
});

export const {updateUserState, resetUserState} = userSlice.actions;
export default userSlice.reducer;
