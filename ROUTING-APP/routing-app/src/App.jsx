import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter , Route,Routes , Link , NavLink } from 'react-router-dom'
import Home from './components/Home'
import Settings from './components/Settings'
import About from './components/About'
import Dashboard from './components/Dashboard' 

import Profile from './components/Profile'
import FetchUsers from './components/fetch-users/fetchUsers'

import AxiosUsers from './components/axios-users/AxiosUsers'

function App() {

  return(
    <BrowserRouter>
    <nav>
      <Link to ="/">Home</Link> |
      <NavLink to = "/about" className={({isActive}) => isActive ? 'active' : ''}>  About </NavLink> |
    
    <Link to ="/dashboard/settings">Settings</Link> |
    <Link to = "/dashboard/profile">Profile</Link>  |
    <Link to = "/dashboard/fetch">Fetch Users</Link> |
    <Link to = "/dashboard/axios">Axios Users</Link>
    
    </nav>

    <Routes>
      <Route path='/' element={<Home />}></Route>
      <Route path='/about' element = {<About />} />
      <Route path='/dashboard' element={<Dashboard/>} >
          <Route path='settings' element= {<Settings/>}/>
          <Route path='profile' element = {<Profile />}/>
          <Route path = 'fetch' element = {<FetchUsers />}/>
          <Route path = 'axios' element = {<AxiosUsers/>}/>
          
      </Route>

    </Routes>
    
    </BrowserRouter>



  )
  
}

export default App
