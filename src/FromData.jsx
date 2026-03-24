import { useState } from "react";
function FormData(){

    const [userName, setUserName] = useState("");

    const getUserName = (event) => {
        setUserName(event.target.value);
    }

    const [newUser, setNewUser] = useState("");

    const userDetails = (event) => {
        event.preventDefault();
        setNewUser(userName);
    }
    return(
        <form onSubmit={userDetails}>
            <h1>{newUser}</h1>
            <input type="text" placeholder="Enter ur name" onChange={getUserName}/>
            <br />
            <button type="submit">click me</button>
        </form>
    )
}

export default FormData;