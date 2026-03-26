import {createAsyncThunk,createSlice,nanoid} from '@reduxjs/toolkit'
import axios from 'axios'

export const postApi=createAsyncThunk('postApi',async(data)=>{
     const response=await axios.post('https://685e7c5d7b57aebd2af99d35.mockapi.io/user/user',data)
     return response.data
})

export const getApi=createAsyncThunk('getApi',async()=>{
    const response=await axios.get('https://685e7c5d7b57aebd2af99d35.mockapi.io/user/user')
    return response.data
})

export const deleteApi=createAsyncThunk('deleteApi',async(id)=>{
    const response=await axios.delete(`https://685e7c5d7b57aebd2af99d35.mockapi.io/user/user/${id}`)
    return response.data
})
export const updateApi=createAsyncThunk('updateApi',async({data,id})=>{
    const response=await axios.put(`https://685e7c5d7b57aebd2af99d35.mockapi.io/user/user/${id}`,data)
    return response.data
})

const apiSlice=createSlice({
    name:'api',
    initialState:{
        data:[],
        isLoading:false,
        error:null
    },
    extraReducers:(builder)=>{
        builder.addCase(postApi.pending,(state,action)=>{
            state.isLoading=true
        })
        builder.addCase(postApi.fulfilled,(state,action)=>{
            state.isLoading=false
            state.data.push({
                ...action.payload,
                id:nanoid(),
            })
        })
        builder.addCase(postApi.rejected,(state,action)=>{
            state.isLoading=false
            state.error=action.error.message||"Something went wrong"
        })
        builder.addCase(getApi.pending,(state,action)=>{
            state.isLoading=true
        })
        builder.addCase(getApi.fulfilled,(state,action)=>{
            state.isLoading=false
            state.data=action.payload
        })
        builder.addCase(getApi.rejected,(state,action)=>{
            state.isLoading=false
            state.error=action.error.message||"Something went wrong"
        })
        builder.addCase(deleteApi.pending,(state,action)=>{
            state.isLoading=true
        })
        builder.addCase(deleteApi.fulfilled,(state,action)=>{
            state.isLoading=false
            state.data=state.data.filter((e,i,a)=>{
                return e.id !==action.payload.id
            })
        })
        builder.addCase(deleteApi.rejected,(state,action)=>{
            state.isLoading=false
            state.error=action.error.message||"Something went wrong"
        })
        builder.addCase(updateApi.pending,(state,action)=>{
            state.isLoading=true
        })
        builder.addCase(updateApi.fulfilled,(state,action)=>{
            state.isLoading=false
            state.data=state.data.map(item=>
                item.id===action.payload.id?action.payload:item
            )
        })
        builder.addCase(updateApi.rejected,(state,action)=>{
            state.isLoading=false
            state.error=action.error.message||"Something went wrong"
        })
    }
})

export default apiSlice