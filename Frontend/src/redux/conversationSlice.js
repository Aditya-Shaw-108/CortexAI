import { createSlice } from '@reduxjs/toolkit'


export const conversationSlice = createSlice({
    name: 'conversation',
    initialState:{
        conversations:[],
        selectedConversation:null,
        skipNextFetch: false,
    },
    reducers:{
        setConversations:(state,action)=>{
            state.conversations = action.payload
        },
        addConversation:(state,action)=>{
            state.conversations.unshift(action.payload)
        },
        setSelectedConversation:(state,action)=>{
            state.selectedConversation = action.payload
        },
        setSkipNextFetch: (state, action) => {
            state.skipNextFetch = action.payload;
        }
    }
})

export const { setConversations, addConversation, setSelectedConversation, setSkipNextFetch } = conversationSlice.actions;

export default conversationSlice.reducer;





    

        