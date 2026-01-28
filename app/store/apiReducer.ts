import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ApiState {
  data: any[];
}

const initialState: ApiState = {
  data: [],
};

const apiSlice = createSlice({
  name: "api",
  initialState,
  reducers: {
    setApiData: (state, action: PayloadAction<any[]>) => {
      state.data = action.payload;
    },
  },
});

export const { setApiData } = apiSlice.actions;
export default apiSlice.reducer;
