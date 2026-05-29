import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DesignState {
  grid: (string | null)[];
}

const initialState: DesignState = {
  grid: Array(36).fill(null),
};

const designSlice = createSlice({
  name: "design",
  initialState,
  reducers: {
    setTileAtLocation: (
      state,
      action: PayloadAction<{ index: number; tileId: string | null }>,
    ) => {
      const { index, tileId } = action.payload;
      if (index >= 0 && index < 36) {
        state.grid[index] = tileId;
      }
    },
    clearGrid: (state) => {
      state.grid = Array(36).fill(null);
    },
  },
});

export const { setTileAtLocation, clearGrid } = designSlice.actions;
export default designSlice.reducer;
