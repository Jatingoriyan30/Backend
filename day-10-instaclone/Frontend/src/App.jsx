import AppRoutes from "./AppRoutes"
import { Authprovider } from "./Features/auth/Auth.context"
import { PostContextProvider } from "./Features/post/Postcontext"
import "./style.scss"

const App = () => {
  return (
    <>
      <Authprovider>
        <PostContextProvider>
          <AppRoutes />
        </PostContextProvider>
      </Authprovider>
    </>
  )  
}

export default App
