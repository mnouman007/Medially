import { configureStore } from '@reduxjs/toolkit'
import userReducer from '../slices/userSlice'
import questionReducer from '../slices/questionSlice'
import interestsReducer from '../slices/interestsSlice'
import matchReducer from '../slices/matchSlice'
import matchDetailReducer from '../slices/matchDetailSlice'
import exploreReducer from '../slices/exploreSlice'
import chatReducer from '../slices/chatSlice'
import notificationReducer from '../slices/notificationsSlice'
import filterReducer from '../slices/filterSlice'
import sliderReducer from '../slices/sliderSlice'
import ticketReducer from '../slices/TicketSlice'


export const store = configureStore({
  reducer: {
    user:userReducer,
    question:questionReducer,
    interests:interestsReducer,
    match:matchReducer,
    matchDetail:matchDetailReducer,
    explore:exploreReducer,
    chat:chatReducer,
    notifications:notificationReducer,
    filter:filterReducer,
    slider:sliderReducer,
    ticket:ticketReducer,


  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch