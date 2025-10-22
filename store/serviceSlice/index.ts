import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IServiceSlice {
  icon: string | null;
  amount: number | null;
  name: string | null;
}

const initialState: IServiceSlice = {
  icon: null,
  amount: null,
  name: null,
};

const serviceSlice = createSlice({
  name: "serviceSlice",
  initialState,
  reducers: {
    setService: (state, action: PayloadAction<IServiceSlice>) => {
      state.name = action.payload.name;
      state.amount = action.payload.amount;
      state.icon = action.payload.icon;
    },
  },
});

export const { setService } = serviceSlice.actions;
export default serviceSlice.reducer;
