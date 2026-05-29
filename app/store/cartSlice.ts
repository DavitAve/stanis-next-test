import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { TileItem } from "@/types/tile";

interface CartState {
  items: TileItem[];
}

const initialState: CartState = {
  items: [
    {
      id: "1",
      name: "Ocean Wave",
      collection: "Ocean Wave",
      image: "bg-gradient-to-br from-[#2E5B88] to-[#1A365D]",
      quantity: 10,
      unitPrice: 28.0,
    },
    {
      id: "2",
      name: "Forest Fern",
      collection: "Forest Fern",
      image: "bg-gradient-to-br from-[#3D6A5D] to-[#1E352F]",
      quantity: 1,
      unitPrice: 30.0,
    },
    {
      id: "3",
      name: "Terracotta Dot",
      collection: "Terracotta Dot",
      image: "bg-gradient-to-br from-[#B35433] to-[#6E2E17]",
      quantity: 3,
      unitPrice: 26.0,
    },
    {
      id: "4",
      name: "Yellow Star",
      collection: "Yellow Star",
      image: "bg-gradient-to-br from-[#DCA134] to-[#805B12]",
      quantity: 1,
      unitPrice: 29.0,
    },
  ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    updateQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>,
    ) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item && action.payload.quantity >= 0) {
        item.quantity = action.payload.quantity;
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.id !== action.payload);
    },
    addItem: (state, action: PayloadAction<Omit<TileItem, "quantity">>) => {
      const existing = state.items.find((i) => i.id === action.payload.id);
      if (existing) {
        existing.quantity += 50;
      } else {
        state.items.push({ ...action.payload, quantity: 50 });
      }
    },
    addTileToCart: (
      state,
      action: PayloadAction<{
        id: string;
        name: string;
        collection: string;
        image: string;
        unitPrice: number;
      }>,
    ) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },
  },
});

export const { updateQuantity, removeItem, addItem, addTileToCart } =
  cartSlice.actions;
export default cartSlice.reducer;
