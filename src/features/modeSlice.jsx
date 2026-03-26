import { createSlice } from "@reduxjs/toolkit";

const modeSlice=createSlice({
    name:"mode",
    initialState:false,
    reducers:{
        toggle:(state,action)=>{
            return !state
        }
    }
})

export default modeSlice
export const {toggle}=modeSlice.actions