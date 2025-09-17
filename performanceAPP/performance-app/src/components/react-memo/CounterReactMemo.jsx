import React from "react";

function Hello ({name})
{
    console.log("child render:" , name);
    return <h2>Hello , {name}</h2>
    

}

const HelloMemo = React.memo(function Hello ({name})
{
    console.log ("Child render:", name);
    return <h2>Hello , {name}!</h2>;
} );


function CounterReactMemo()
{
    const [count , setCount] =React.useState(0);
    return 
(
    <div>
        <h1>Parent Count : {count}</h1>
        <button onClick={() => setCount(c => c+1)}> + Increment </button>
        <Hello name ="Emplayee" />
    </div>
);
}
export default  CounterReactMemo