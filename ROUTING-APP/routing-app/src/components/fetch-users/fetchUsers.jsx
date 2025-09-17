
import React ,   {useState , useEffect } from "react";


function FetchUsers() 
{
     const [ users , setUsers]  = useState([]);

     useEffect (()=>
    {
        fetch('http://jsonplaceholder.typicode.com/users')
        .then(response =>response.json() ) //convert response to json
        .then (data => setUsers(data))
        .catch(error => console.error('Fetch error :' , error));
    } , [] );

    return(
        <div>
            <h2>Users (using Fetch) </h2>
            <ul>
                {users.map(user =>
                (
                    <li key = {user.id} > {user.name} |  {user.email} </li>
                ))}
            </ul>
        </div>
    );
}
export default FetchUsers