// import { createSlice, PayloadAction } from "@reduxjs/toolkit";

// export type ItemType = {
//   id: number;
//   title: string;
//   category: string;
//   price: number;
//   images: string[];
// };

// type CartState = {
//   totalAmount: number;
//   items: ItemType[];
//   totalQty: number;
// };

// const initialState: CartState = {
//   totalAmount: 0,
//   items: [],
//   totalQty: 0,
// };

// export const cartSlice = createSlice({
//   name: "cart",
//   initialState: initialState,
//   reducers: {
//     // add action

//     addToCart: (state, action: PayloadAction<ItemType>) => {
        
//         // Check if Existing Item already in cart

//         const existingItem = state.items.find(
//             (proId) => proId.id === action?.payload.id,
//         );
//         if (existingItem) {
//             state.totalAmount += action.payload.price;
//             state.totalQty++;
//         } 
//         else {
//             const newitem = state.items.push(action.payload);
//         }
//         },
//     },
// });

// export const {
//     addToCart
// } = cartSlice.actions;

// export default cartSlice.reducer;



import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type ItemType = {
  id: number;
  title: string;
  category: string;
  price: number;
  images: string[];
};

type CartState = {
  totalAmount: number;
  items: ItemType[];
  totalQty: number;
};

const initialState: CartState = {
  totalAmount: 0,
  items: [],
  totalQty: 0,
};

export const cartSlice = createSlice({
  name: "cart",
  initialState: initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<ItemType>) => {
      const existingItem = state.items.find(
        (proId) => proId.id === action.payload.id
      );

      if (existingItem) {
        state.totalAmount += action.payload.price;
        state.totalQty++;
      } else {
        state.items.push(action.payload);
        state.totalAmount += action.payload.price;
        state.totalQty++;
      }
    },

    deleteFromCart: (state, action: PayloadAction<number>) => {
      const targetItem = state.items.find((item) => item.id === action.payload);
      if (!targetItem) return;

      state.items = state.items.filter((item) => item.id !== action.payload);
      state.totalAmount = Math.max(0, state.totalAmount - targetItem.price);
      state.totalQty = Math.max(0, state.totalQty - 1);
    },
  },
});

export const { addToCart, deleteFromCart } = cartSlice.actions;

export default cartSlice.reducer;