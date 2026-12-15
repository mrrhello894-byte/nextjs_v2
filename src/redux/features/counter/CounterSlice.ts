import { createSlice } from "@reduxjs/toolkit";

const initialState ={
    amount : 0,
    total: 0
}
export const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers: {
        increment: (state) => {
            state.amount += 1
            // state.total += state.amount
        },
        decrement: (state) =>{
            state.amount <= 0 ? 0 : state.amount -= 1
        },
        incrementByTotalAmount: (state, action) => {
            action.payload.total += state.amount
        }
    }
})

export const {
    increment, decrement, incrementByTotalAmount
} = counterSlice.actions;
export default counterSlice.reducer;
