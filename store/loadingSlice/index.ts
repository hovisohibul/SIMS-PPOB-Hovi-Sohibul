import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ILoadingSlice {
  isLoading: boolean;
}

const initialState: ILoadingSlice = {
  isLoading: false,
};

const loadingSlice = createSlice({
  name: "loadingSlice",
  initialState,
  reducers: {
    setIsLoading: (state, action: PayloadAction<ILoadingSlice>) => {
      state.isLoading = action.payload.isLoading;
    },
  },
});

export const { setIsLoading } = loadingSlice.actions;
export default loadingSlice.reducer;
