import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0,
    name: 'jai'
} 

const counterSlice = createSlice({
    name: 'counter',
    initialState,
    reducers:{
        increment: (state, action) => {
            state.value += 1
        },
        decrement: (state, action) => {
            if(state.value > 0){
            state.value -= 1
            } 
        },
        changeByValue: (state, action) => {
            console.log(action);
            state.value = action.payload
        }, 
        changeName: (state, action) => {
            console.log(action)
            state.name = action.payload
        }
    } 
})

export const {increment, decrement, changeByValue, changeName} = counterSlice.actions

export default counterSlice.reducer