import { createSlice } from '@reduxjs/toolkit'


export const conversationSlice = createSlice({
    name: 'conversation',
    initialState:{
        conversations:[],
        convoID:null,
        convoTitle:null,
    },
    reducers:{
        setConversations:(state,action)=>{
            state.conversations = action.payload
        },
        addConversation:(state,action)=>{
            state.conversations.unshift(action.payload)
        },
        setConvoTitle:(state,action)=>{
            state.convoTitle = action.payload
        },
        setConvoID:(state,action)=>{
            state.convoID = action.payload
        }
    }
})

export const { setConversations, addConversation,  setConvoTitle, setConvoID } = conversationSlice.actions;

export default conversationSlice.reducer;





    

        