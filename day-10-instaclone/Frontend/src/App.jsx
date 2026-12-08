import AppRoutes from "./AppRoutes"
import { Authprovider } from "./Features/auth/Auth.context"
import "./style.scss"

const App = () => {
  return (
    <>
      <Authprovider>
        <AppRoutes />
      </Authprovider>
    </>
  )
}

export default App
