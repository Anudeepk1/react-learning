function First(props){

    const {name, age, email} = props.userData;
    return(
        <div>
            <h1>First Component</h1>
            <p>Hello, {name}!</p>
            <p>Age: {props.userData.age}</p>
            <p>Email: {props.userData.email}</p>
        </div>
    )
}

export default First;