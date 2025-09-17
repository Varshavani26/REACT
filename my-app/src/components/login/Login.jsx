import React,{useState} from "react";
import  './login.css';

function Login()
{
    const [emailValue , setEmailValue ] = useState ('');
    const [passwordValue , setPasswordValue] = useState('');
    

    const handleChange = (event) =>
    {
        setEmailValue(event.target.value);

    }
    const handleChange2 = (event) =>
    {
        setPasswordValue(event.target.value);

    }
    return (

    <div>
    <form className="logincss">
        {/*Email Field */}  
        <input
            type = "text"
            value={emailValue}
            onChange={handleChange}
            placeholder="Enter Email" 
        /><br></br>
        <input
            type = "password"
            value={passwordValue}
            onChange={handleChange2}
            placeholder="Enter Password" 
        />
        <br />
        <input type = "submit" value="Submit" />
    </form>

        <p>Current email : {emailValue}</p>
         <p>Current Password : {passwordValue}</p>

    </div>
);

}


export default Login