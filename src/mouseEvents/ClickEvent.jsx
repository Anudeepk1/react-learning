function ClickEvent(){
    function clickHandler(){
        alert("Button Clicked");
    }                   
    return(
        <div>
            <h1>Click Event</h1>
            <button onClick={clickHandler}>Click Me</button>
            <button onMouseEnter={() => console.log("Mouse Hovered")}>Hover Me</button>
        </div>
    )
}
export default ClickEvent;