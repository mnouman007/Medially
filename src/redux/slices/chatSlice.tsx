import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentChatData: [],
  loading: false,
  error: null,
};

export const getChatData = createAsyncThunk(
  'chat',
  async (_, { rejectWithValue }) => {
    try {
      let response = await API.gettingChat();
      if (response?.status === 200) {
      
        return response.data;
      } else {
        return rejectWithValue('Unexpected response status');
      }
    } catch (error) {
        console.log("error", error?.response?.data?.message)
      return rejectWithValue(error.message || 'An error occurred');
    }
  },
);

export const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(getChatData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getChatData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentChatData = action.payload;
      })
      .addCase(getChatData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentChatData = [];
      });
  },
});

export const {} = chatSlice.actions;
export default chatSlice.reducer;
