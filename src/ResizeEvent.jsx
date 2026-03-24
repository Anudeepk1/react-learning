import {useState, useEffect, use} from "react";

function ResizeEvent(){

    function handleResize(){
        setSize({
            width: window.innerWidth,
            height: window.innerHeight
        });
    }

    const [size , setSize] = useState({
        width: window.innerWidth,
        height: window.innerHeight
    });

    useEffect(() => {       
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };      
    }, []);
    return(
        <div>
            <h1>Resize Event</h1>
            <p>Width: {size.width}</p>
            <p>Height: {size.height}</p>
        </div>
    );
}

export default ResizeEvent;