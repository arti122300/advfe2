import { configureStore } from "@reduxjs/toolkit";
import apiReducer from "./apiReducer";
export const store = configureStore({
  reducer: {
    apiData: apiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
