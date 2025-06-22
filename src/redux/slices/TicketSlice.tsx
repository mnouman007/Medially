import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {API} from '@src/services/Api';

const initialState = {
  currentTicketData: [],
  loading: false,
  error: null,
};

export const getTicketData = createAsyncThunk(
  'ticket',
  async (_, {rejectWithValue}) => {
    try {
      let response = await API.gettingTickets(0,100);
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

export const TicketSlice = createSlice({
  name: 'ticket',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder

      .addCase(getTicketData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getTicketData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.currentTicketData = action.payload;
      })
      .addCase(getTicketData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentTicketData = [];
      });
  },
});

export const {} = TicketSlice.actions;
export default TicketSlice.reducer;
