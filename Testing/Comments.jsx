import React from "react";
import { useState, useEffect } from "react";
import axios from "axios";

const Comments = () => {

const [comments,setComments] = useState(null);


useEffect(() => {


    async function getComments(){


        const comments = await axios.get('https://jsonplaceholder.typicode.com/comments');

        console.log(comments);

        setComments(comments.data);


    }


    getComments();
    


}, []);


    return(


        <>
        
        <h5>Comments Page</h5>
        
        <ul>


{comments?.map((a,index) => (

<li key = {index} data-testid = "AllLstId">{a.name}</li>

))}


        </ul>


        </>

    )

}


export default Comments;
