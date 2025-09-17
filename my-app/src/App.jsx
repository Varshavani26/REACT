
import './App.css'
import { useState } from 'react'
import Login from './components/login/Login'
import Header from './components/header/Header';


function App() {
    const[count , setCount] = useState(0);

//  return (
//     <div>
//         <p> You Clicked {count} times </p>
//         <button onClick={() => setCount(count + 1 )}>

//          Click me 
    
//         </button>

//     </div>
//  );

return <>

<Header />
<Login />


</>

   
 
}

export default App
