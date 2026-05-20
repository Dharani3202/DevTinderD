import NavBar from "./components/NavBar"
import { BrowserRouter,Routes,Route } from "react-router-dom"
import Body from "./components/Body"
import Profile from "./components/Profile"
import Login from "./components/Login"
import { Provider } from "react-redux"
import Connections from "./components/Connections"
import appStore from "./utils/appStore"
import Feed from "./components/Feed"
import Requests from "./components/Requests"
function App() {

  return (
    <>
      <Provider store={appStore}>
       <BrowserRouter basename="/">
       <Routes>
        <Route path="/" element={<Body/>}>
        <Route path="/feed" element={<Feed/>}/>
        <Route path="/profile" element={<Profile/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/connections" element={<Connections/>}/>
               <Route path="/requests" element={<Requests/>}/>

        </Route>
        </Routes>
       </BrowserRouter>
       </Provider>
    </>
  )
}

export default App;
