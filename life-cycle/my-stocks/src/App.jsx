import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/header/Header'
import ThreeLifecycle from './features/userprofile/UserProfile'
import UserProfile from './features/userprofile/UserProfile'



function App() {
  return <>

  <Header />
  <div className="main">
    
<UserProfile  userId = "1" />


     </div>


</>
  
  
}

export default App
