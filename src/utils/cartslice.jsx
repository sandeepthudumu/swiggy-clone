import { createSlice } from "@reduxjs/toolkit";

const cartslice =createSlice({
    name: "cart",
    initialState:{
        items:[]
    },
    reducers:{
        addItem:(state,action)=>{
            // here modifying the state
            state.items.push(action.payload)
        },
        removeItem: (state, action) => {
            state.items = state.items.filter
            (item => item.card.info.id !== action.payload.card.info.id);
            //it removes the specific item
        },
        
        // removeItem:(state,action)=>{
        //     state.items.pop()
        //it removes the last item
        // },
        clearCart:(state)=>{
            state.items.length=0
        }
    }
});

export const {addItem,removeItem,clearCart } = cartslice.actions;
export default cartslice.reducer