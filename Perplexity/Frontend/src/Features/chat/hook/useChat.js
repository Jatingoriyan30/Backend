
import { useDispatch, useSelector } from "react-redux";

import { initializeSocketConnection } from "../service/chat.socket";

import {
    sendMessage,
    getChats,
    getMessage,
    deleteChat
} from "../service/chat.api";

import {
    setChats,
    setLoading,
    setError,
    setCurrentChatId,
    upsertChat,
    setChatMessages,
    clearCurrentChat,
    removeChat
} from "../chat.slice";


export const useChat = () => {

    const dispatch = useDispatch();

    // Redux se chats ka current data lena
    const chats = useSelector(state => state.chat.chats);


    // 1. Database se saare chats fetch karna
    async function handleGetChats() {

        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await getChats();

            // Array ko object mein convert karna
            const chatsObject = {};

            data.chats.forEach(chat => {
                chatsObject[chat._id] = {
                    ...chat,
                    messages: []
                };
            });

            dispatch(setChats(chatsObject));

        } catch (error) {

            dispatch(
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch chats"
                )
            );

        } finally {
            dispatch(setLoading(false));
        }
    }


    // 2. Kisi particular chat ke messages fetch karna
    async function handleGetMessages(chatId) {

        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            dispatch(setCurrentChatId(chatId));

            const data = await getMessage(chatId);

            dispatch(
                setChatMessages({
                    chatId,
                    messages: data.messages
                })
            );

            return data;

        } catch (error) {

            dispatch(
                setError(
                    error.response?.data?.message ||
                    "Unable to fetch messages"
                )
            );

            return null;

        } finally {
            dispatch(setLoading(false));
        }
    }


    // 3. New message send karna
    async function handleSendMessage({ message, chatId }) {

        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            const data = await sendMessage({
                message,
                chatId
            });

            const { chat, userMessage, aiMessage } = data;

            // Existing chat ke messages preserve karna
            const previousMessages = chatId
                ? chats[chatId]?.messages || []
                : [];

            // Redux mein updated chat aur messages save karna
            dispatch(
                upsertChat({
                    chat,
                    messages: [
                        ...previousMessages,
                        userMessage,
                        aiMessage
                    ]
                })
            );

            // Current chat ID update karna
            dispatch(setCurrentChatId(chat._id));

            return data;

        } catch (error) {

            dispatch(
                setError(
                    error.response?.data?.message ||
                    "Unable to send message"
                )
            );

            return null;

        } finally {
            dispatch(setLoading(false));
        }
    }


    // 4. New Thread create karna
    function handleNewChat() {

        dispatch(clearCurrentChat());
    }


    // 5. Chat delete karna
    async function handleDeleteChat(chatId) {

        try {
            dispatch(setLoading(true));
            dispatch(setError(null));

            await deleteChat(chatId);

            dispatch(removeChat(chatId));

        } catch (error) {

            dispatch(
                setError(
                    error.response?.data?.message ||
                    "Unable to delete chat"
                )
            );

        } finally {
            dispatch(setLoading(false));
        }
    }


    return {
        initializeSocketConnection,

        handleGetChats,
        handleGetMessages,
        handleSendMessage,
        handleNewChat,
        handleDeleteChat
    };

};
