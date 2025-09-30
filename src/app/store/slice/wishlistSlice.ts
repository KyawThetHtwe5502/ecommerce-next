import { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from './../../../../node_modules/@reduxjs/toolkit/src/createSlice';

export interface WishlistItem {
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
interface wishState {
    items : WishlistItem[]
};

const initialState: wishState = {
    items: []
};

const saveWishlist = (state: wishState) => {
    try {
localStorage.setItem("wishlist",JSON.stringify(state))
    } catch(err){
        console.log(err)
    }
}

export const wishlistSlice = createSlice({
    name: "wishlist",
    initialState,
    reducers: {
        addToWishlist : (state,action: PayloadAction<WishlistItem>) => {
            const exists = state.items.find((item) => item.id === action.payload.id);
            if(!exists){
                state.items.push(action.payload)
            };
            saveWishlist(state);
        },
        removeFromWishlist : (state,action: PayloadAction<number>) => {
            state.items = state.items.filter((item) => item.id !== action.payload);
            saveWishlist(state);
        },
        clearWishlists: (state) => {
            state.items = [];
            saveWishlist(state);
        }
    }
});

export const {addToWishlist, removeFromWishlist,clearWishlists} = wishlistSlice.actions;

export default wishlistSlice.reducer