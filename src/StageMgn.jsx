import { useState, useEffect } from "react";

function StageMgn() {
    const [city, setCity] = useState("Hyderabad");

    useEffect(() => {
        if(city === "Goa"){
            setCity("Bangalore");
        } else {
            setCity("Hyderabad");
        }
    }, [city]);

    return(
        <div>
            <h1>Stage Management:: {city}</h1>
        </div>
    )
}

export default StageMgn;