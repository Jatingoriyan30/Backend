import { initializeSocketConnection } from "../service/chat.socket";
import { sendMessage, getChats, getMessage, deleteChat } from "../service/chat.api";
import { setChats, setLoading, setError, setCurrentChatId } from "../chat.slice";
import {useDispatch} from "react-redux"

export const useChat = () => {

    const dispatch = useDispatch()

    async function handleSendMessage({message, chatId}) {
        dispatch(setLoading(true))

        const data = await sendMessage({message, chatId})

        const {chat, aiMessage} = data

        dispatch(setChats((prev)=>{
            return {
                ...prev,
                [chat._id]: {
                    ...chat, 
                    message: [{content: message, role: "user"}, aiMessage]
                },
            }
        }))
        dispatch(setCurrentChatId(chat._id))
    }

    return {
        initializeSocketConnection,
        handleSendMessage
    }
}