import { useContext } from "react";
import ThemeContext from "./ThemeContext";
import './ThemeToggler.css';

function ThemeToggler() {
    const {darkMode,setDarkMode} = useContext(ThemeContext);
 
    return (
        <button onClick = {() => setDarkMode(prev => !prev)} id = 'buttonu'>
        Switch to {darkMode ? 'Light' : 'Dark'} Mode
        </button>
    );
}
export default ThemeToggler