import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Header from './components/header/Header';
import './App.css'
import Product from './components/product/Product';
import ThemeProvider from './components/context-api/ThemeProvider';
import ThemeToggler from './components/context-api/ThemeToggler';

function App() {
  const [products , setProducts] = useState([
    {name : 'Apple' , price : 29.0 , description :"hello apple"},
    {name : 'Mango' , price : 39.0, description : "hello mango"},
    {name : 'Tea' , price : 49.0 , description : "hello tea"}
  ]);

  return (
    <>
    <ThemeProvider>
      <ThemeToggler />
    
    <Header />
    <h2> Products</h2>
    <div className='products'>
      {products.map((product , index) => 
      (
        <Product

        key = {index}
        name = {product.name}
        price = {product.price}
        description = {product.description}
        
        />  
            
      ))}

    </div>
</ThemeProvider>
     </>
  );
}

export default App
