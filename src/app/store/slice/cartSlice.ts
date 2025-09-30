import { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from './../../../../node_modules/@reduxjs/toolkit/src/createSlice';

export interface cartItem {
    product: {
         id: number;
  name: string;
  description: string;
  price: number;
  salePrice?: number; // optional
  isFlashSale: boolean;
  flashSaleEnd?: string | null; // ISO date string
  variants?: any[]; // refine type later
  category?: string; // can be ObjectId string
    }
    quantity: number
    subtotal: number
 
}
interface cartState {
    items : cartItem[]
};

const initialState: cartState = {
    items: []
};

const saveCart = (state: cartState) => {
    try {
localStorage.setItem("cartList",JSON.stringify(state))
    } catch(err){
        console.log(err)
    }
}

export const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart : (state,action: PayloadAction<cartItem>) => {
            const exists = state.items.find((item) => item.product.id === action.payload.product.id);
            if(!exists){
                state.items.push(action.payload)
            };
            saveCart(state);
        },
        removeFromCart : (state,action: PayloadAction<number>) => {
            state.items = state.items.filter((item) => item.product.id !== action.payload);
            saveCart(state);
        },
        clearCart: (state) => {
            state.items = [];
            saveCart(state);
        }
    }
});

export const {addToCart, removeFromCart,clearCart} = cartSlice.actions;

export default cartSlice.reducer