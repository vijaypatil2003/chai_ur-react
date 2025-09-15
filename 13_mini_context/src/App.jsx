import './App.css'
import UserContextProvider from './Context/UserContextProvider'
import Login from './Component/Login'
import Profile from './Component/Profile'

function App() {

  return (
    <UserContextProvider> 
        <h1>Hello</h1>
        <Login />
        <Profile />
    </UserContextProvider>
  )
}

export default App
