import { useEffect } from 'react'
import { useSelector } from 'react-redux'
import { useChat } from '../hook/useChat'
import { useState } from 'react'
import style from "../styles/Dashboard.module.scss"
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
    Sparkles
} from "lucide-react";

const Dashboard = () => {

    const [isOpen, setIsOpen] = useState(false);
    const [question, setQuestion] = useState("");

  const chat = useChat()

  const { user } = useSelector(state => state.auth)
  console.log(user)

  useEffect(() => {

    chat.initializeSocketConnection()

  }, [])


  return (
    <>
     <div className={style.dashboard}>

            {/* Sidebar */}

            <aside className={`${style.sidebar} ${isOpen ? style.open : ""}`}>

                <div className={style.logoSection}>
                    <h2>Perplixity</h2>

                    <button
                        className={style.closeButton}
                        onClick={() => setIsOpen(false)}
                    >
                        <X size={20} />
                    </button>
                </div>

                <button className={style.newThread}>
                    <Plus size={19} />
                    New Thread
                </button>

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

                <div className={style.recentSection}>

                    <p>RECENT</p>

                    <a href="#">
                        <MessageSquare size={17} />
                        React Authentication
                    </a>

                    <a href="#">
                        <MessageSquare size={17} />
                        Understanding MongoDB
                    </a>

                    <a href="#">
                        <MessageSquare size={17} />
                        JavaScript Concepts
                    </a>

                </div>

                <button className={style.settings}>
                    <Settings size={19} />
                    Settings
                </button>

            </aside>


            {/* Main Content */}

            <main className={style.mainContent}>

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
                            U
                        </div>
                    </div>

                </header>


                {/* Welcome Section */}

                <section className={style.content}>

                    <div className={style.welcome}>

                        <Sparkles size={25} />

                        <h1>Where knowledge begins.</h1>

                        <p>
                            Ask anything. Discover everything.
                        </p>

                    </div>


                    {/* Search Box */}

                    <div className={style.searchBox}>

                        <textarea
                            placeholder="Ask anything..."
                            value={question}
                            onChange={(event) =>
                                setQuestion(event.target.value)
                            }
                        />

                        <div className={style.searchActions}>

                            <div className={style.leftActions}>

                                <button>
                                    <Globe size={17} />
                                    Web
                                </button>

                                <button>
                                    <Paperclip size={17} />
                                </button>

                            </div>

                            <button
                                className={style.sendButton}
                                disabled={!question.trim()}
                            >
                                <ArrowUp size={20} />
                            </button>

                        </div>

                    </div>


                    {/* Suggested Prompts */}

                    <div className={style.suggestions}>

                        <button>
                            <Search size={16} />
                            Explain React hooks
                        </button>

                        <button>
                            <Globe size={16} />
                            Latest technology trends
                        </button>

                        <button>
                            <Sparkles size={16} />
                            Explore AI
                        </button>

                    </div>

                </section>

            </main>

        </div>

    </>
  )
}

export default Dashboard
