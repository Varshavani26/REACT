
import React ,   {useState , useEffect } from "react";
import axios from 'axios';

function AxiosUsers() 
{
     const [ users , setUsers]  = useState([]);

     useEffect (()=>
    {
        axios.get('http://jsonplaceholder.typicode.com/users')
        
        .then (response => setUsers(response.data)) 
        .catch(error => console.error('Axios error :' , error));
    } , [] );

    return(
        <div>
            <h2>Users (Axios) </h2>
            <ul>
                {users.map(user =>
                (
                    <li key = {user.id} > {user.name} | {user.email} </li>
                ))}
            </ul>
        </div>
    );
}
export default AxiosUsers;