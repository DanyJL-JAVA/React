import React from "react";
import { useState } from "react";

const Counter = () => {


    const [count,setCount] = useState(1);

    return(

        <>
        
        <h5>Counter Page</h5>

        <input type = "button" data-testid = "addId" value = "add" onClick = {() => setCount(count + 1)}></input>
        <span data-testid = "counterId">{count}</span>
        <input type = "button" data-testid = "lessId" value = "less" onClick = {() => setCount(count - 1)}></input>

        
        </>


    )


}

export default Counter;
