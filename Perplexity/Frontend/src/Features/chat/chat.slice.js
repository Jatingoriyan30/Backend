
import { createSlice } from "@reduxjs/toolkit";

const chatSlice = createSlice({

    name: "chat",

    initialState: {
        chats: {},
        currentChatId: null,
        isLoading: false,
        error: null
    },

    reducers: {

        setChats: (state, action) => {
            state.chats = action.payload;
        },

        upsertChat: (state, action) => {
            const { chat, messages } = action.payload;

            const previousMessages =
                state.chats[chat._id]?.messages || [];

            state.chats[chat._id] = {
                ...chat,
                messages: messages ?? previousMessages
            };
        },

        setChatMessages: (state, action) => {
            const { chatId, messages } = action.payload;

            if (state.chats[chatId]) {
                state.chats[chatId].messages = messages;
            }
        },

        setCurrentChatId: (state, action) => {
            state.currentChatId = action.payload;
        },

        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },

        setError: (state, action) => {
            state.error = action.payload;
        },

        clearCurrentChat: (state) => {
            state.currentChatId = null;
            state.error = null;
        },

        removeChat: (state, action) => {
            delete state.chats[action.payload];

            if (state.currentChatId === action.payload) {
                state.currentChatId = null;
            }
        }
    }
});

export const {
    setChats,
    upsertChat,
    setChatMessages,
    setCurrentChatId,
    setLoading,
    setError,
    clearCurrentChat,
    removeChat
} = chatSlice.actions;

export default chatSlice.reducer;
