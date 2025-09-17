 import './Product.css';
import { useContext } from 'react';
 import ThemeContext from '../context-api/ThemeContext';
 
function Product(props){
     const{darkMode} = useContext(ThemeContext);
    const themeStyle = {
        backgroundColor:darkMode?"#333":"#fff",
        color:darkMode?"#fff":"#000",
    }
    return<>
        <div className='product' style={themeStyle} >
            <h2>{props.name}</h2>
            <p>Price:Rs.{props.price}</p>
            <p>Description:{props.description}</p>
            <button
                className="buy-button">
                    Add to Carts
            </button><br></br>
        </div><br></br>
    </>
}
export default Product;