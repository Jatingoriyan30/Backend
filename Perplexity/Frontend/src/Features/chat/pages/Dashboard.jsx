
import { useEffect, useState } from "react";

import { useSelector } from "react-redux";

import { useChat } from "../hook/useChat";

import style from "../styles/Dashboard.module.scss";

import {
    Plus,
    Home,
    Compass,
    Library,
    MessageSquare,
    Settings,
    Menu,
    X,
    Search,
    ArrowUp,
    Globe,
    Paperclip,
    Sparkles,
    Trash2
} from "lucide-react";


const Dashboard = () => {

    // Local component state
    const [isOpen, setIsOpen] = useState(false);
    const [question, setQuestion] = useState("");


    // Custom chat hook
    const {
        initializeSocketConnection,
        handleGetChats,
        handleGetMessages,
        handleSendMessage,
        handleNewChat,
        handleDeleteChat
    } = useChat();


    // Redux state
    const { user } = useSelector(state => state.auth);

    const {
        chats,
        currentChatId,
        isLoading,
        error
    } = useSelector(state => state.chat);


    // Current chat ke messages
    const currentChat = currentChatId
        ? chats[currentChatId]
        : null;

    const messages = currentChat?.messages || [];


    // Sidebar ke liye chats array
    const chatList = Object.values(chats);


    // Component load hone par chats fetch karna
    useEffect(() => {

        handleGetChats();

        initializeSocketConnection();

    }, []);


    // New Thread
    function handleNewThread() {

        handleNewChat();

        setQuestion("");

        setIsOpen(false);
    }


    // Existing chat select karna
    async function handleSelectChat(chatId) {

        setQuestion("");

        setIsOpen(false);

        await handleGetMessages(chatId);
    }


    // Message send karna
    async function handleSubmit(event) {

        event.preventDefault();

        const message = question.trim();

        if (!message || isLoading) {
            return;
        }

        const data = await handleSendMessage({
            message,
            chatId: currentChatId
        });

        // Successfully send hone par input clear karna
        if (data) {
            setQuestion("");
        }
    }


    // Enter press karne par message send
    function handleKeyDown(event) {

        if (event.key === "Enter" && !event.shiftKey) {

            event.preventDefault();

            handleSubmit(event);
        }
    }


    return (

        <div className={style.dashboard}>

            {/* Sidebar */}

            <aside
                className={`${style.sidebar} ${isOpen ? style.open : ""
                    }`}
            >

                <div className={style.logoSection}>

                    <h2>Perplixity</h2>

                    <button
                        className={style.closeButton}
                        onClick={() => setIsOpen(false)}
                    >
                        <X size={20} />
                    </button>

                </div>


                {/* New Thread */}

                <button
                    className={style.newThread}
                    onClick={handleNewThread}
                >
                    <Plus size={19} />

                    New Thread
                </button>


                {/* Navigation */}

                <nav className={style.navigation}>

                    <a href="#" className={style.active}>
                        <Home size={19} />
                        Home
                    </a>

                    <a href="#">
                        <Compass size={19} />
                        Discover
                    </a>

                    <a href="#">
                        <Library size={19} />
                        Library
                    </a>

                </nav>


                {/* Recent Chats */}

                <div className={style.recentSection}>

                    <p>RECENT</p>

                    {chatList.length === 0 ? (

                        <span className={style.emptyChats}>
                            No recent chats
                        </span>

                    ) : (

                        chatList.map(chat => (

                            <div
                                key={chat._id}
                                className={`${style.chatItem} ${currentChatId === chat._id
                                        ? style.selectedChat
                                        : ""
                                    }`}
                            >

                                <button
                                    className={style.chatTitle}
                                    onClick={() => handleSelectChat(chat._id)}
                                >
                                    <MessageSquare size={17} />

                                    <span>{chat.title || "New Chat"}</span>
                                </button>

                                <button
                                    className={style.deleteButton}
                                    onClick={() => handleDeleteChat(chat._id)}
                                    title="Delete chat"
                                >
                                    <Trash2 size={16} />
                                </button>

                            </div>

                        ))

                    )}

                </div>


                {/* Settings */}

                <button className={style.settings}>

                    <Settings size={19} />

                    Settings

                </button>

            </aside>


            {/* Main Content */}

            <main className={style.mainContent}>


                {/* Header */}

                <header className={style.header}>

                    <button
                        className={style.menuButton}
                        onClick={() => setIsOpen(true)}
                    >
                        <Menu size={22} />
                    </button>


                    <div className={style.profileSection}>

                        <span>Pro</span>

                        <div className={style.profile}>
                            {user?.username?.charAt(0)?.toUpperCase() || "U"}
                        </div>

                    </div>

                </header>


                {/* Content */}

                <section className={style.content}>


                    {/* Welcome Section */}

                    {messages.length === 0 && (

                        <div className={style.welcome}>

                            <Sparkles size={25} />

                            <h1>Where knowledge begins.</h1>

                            <p>
                                Ask anything. Discover everything.
                            </p>

                        </div>

                    )}


                    {/* Messages Section */}

                    {messages.length > 0 && (

                        <div className={style.messagesContainer}>

                            {messages.map((message, index) => (

                                <div
                                    key={message._id || index}

                                    className={
                                        message.role === "user"
                                            ? style.userMessage
                                            : style.aiMessage
                                    }
                                >

                                    {message.role === "ai" && (

                                        <div className={style.aiIcon}>
                                            <Sparkles size={18} />
                                        </div>

                                    )}

                                    <div className={style.messageContent}>

                                        <p>{message.content}</p>

                                    </div>

                                </div>

                            ))}


                            {/* Loading Indicator */}

                            {isLoading && (

                                <div className={style.aiMessage}>

                                    <div className={style.aiIcon}>
                                        <Sparkles size={18} />
                                    </div>

                                    <div className={style.messageContent}>
                                        <p>Thinking...</p>
                                    </div>

                                </div>

                            )}

                        </div>

                    )}


                    {/* Error Message */}

                    {error && (

                        <p className={style.errorMessage}>
                            {error}
                        </p>

                    )}


                    {/* Search Box */}

                    <form
                        className={style.searchBox}
                        onSubmit={handleSubmit}
                    >

                        <textarea

                            placeholder="Ask anything..."

                            value={question}

                            onChange={(event) =>
                                setQuestion(event.target.value)
                            }

                            onKeyDown={handleKeyDown}

                        />


                        <div className={style.searchActions}>

                            <div className={style.leftActions}>

                                <button type="button">
                                    <Globe size={17} />
                                    Web
                                </button>

                                <button type="button">
                                    <Paperclip size={17} />
                                </button>

                            </div>


                            <button

                                type="submit"

                                className={style.sendButton}

                                disabled={!question.trim() || isLoading}

                            >

                                <ArrowUp size={20} />

                            </button>

                        </div>

                    </form>


                    {/* Suggested Prompts */}

                    {messages.length === 0 && (

                        <div className={style.suggestions}>

                            <button
                                type="button"
                                onClick={() =>
                                    setQuestion("Explain React hooks")
                                }
                            >
                                <Search size={16} />
                                Explain React hooks
                            </button>


                            <button
                                type="button"
                                onClick={() =>
                                    setQuestion("Latest technology trends")
                                }
                            >
                                <Globe size={16} />
                                Latest technology trends
                            </button>


                            <button
                                type="button"
                                onClick={() =>
                                    setQuestion("Explore AI")
                                }
                            >
                                <Sparkles size={16} />
                                Explore AI
                            </button>

                        </div>

                    )}

                </section>

            </main>

        </div>

    );

};


export default Dashboard;
