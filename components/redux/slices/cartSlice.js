
import { createSlice } from '@reduxjs/toolkit'
 
const initialState = {
    cardData:[]
}
 
const CartSlice = createSlice({
    name: 'Cart',
    initialState,
    reducers: {
       addItem:(state,action) =>{
        state.cardData.push(action.payload)
       },
        removeItem:(state,action)=>{
            const itemIdToRemove = action.payload;
            state.cardData = state.cardData.filter(item => item.id !== itemIdToRemove);
        },
        updateItem: (state, action) => {
           const updatedObj =  action.payload
           const index = state.cardData.findIndex(item => item.id == updatedObj.id)
            state.cardData[index] = updatedObj
        },
        checkout: ()=>{
            
        }
    },
})
 
export const { addItem, removeItem } = CartSlice.actions
export default CartSlice.reducer