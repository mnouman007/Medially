import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {API} from '../../services/Api';

const initialState = {
  currentQuestionData: [],
  loading: false,
  error: null,
};

export const getQuestionData = createAsyncThunk(
  'question',
  async (_, {rejectWithValue}) => {
    try {
      let response = await API.gettingQuestionNext();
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

export const QuestionSlice = createSlice({
  name: 'question',
  initialState,
  reducers: {
    updateQuestionState: (state, action) => {
      let index = state.currentQuestionData?.findIndex(
        item => item?.id == action.payload.id,
      );
      if (index != -1) {
        let cloneOfCurrentIndex = {...state.currentQuestionData[index]};
        cloneOfCurrentIndex.selectedValue = action.payload.value;
        state.currentQuestionData[index] = {...cloneOfCurrentIndex};
        console.log(
          'state.currentQuestionData[index]',
          state.currentQuestionData[index].selectedValue,
        );
        return state;
      } else {
        console.log('Id Not Matched');
      }
    },
  },
  extraReducers(builder) {
    builder
      .addCase(getQuestionData.pending, (state, action) => {
        state.loading = true;
      })
      .addCase(getQuestionData.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;

        state.currentQuestionData = action.payload;
      })
      .addCase(getQuestionData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.currentQuestionData = [];
      });
  },
});

export const {updateQuestionState} = QuestionSlice.actions;
export default QuestionSlice.reducer;
