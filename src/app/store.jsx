import { configureStore } from "@reduxjs/toolkit";
import apiSlice from "../features/apiSlice";
import modeSlice from "../features/modeSlice";

const store=configureStore({
    reducer:{
        api:apiSlice.reducer,
        mode:modeSlice.reducer
    }

})
export default store