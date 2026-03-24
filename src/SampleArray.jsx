 function SampleArray() {

    let arr = [{
        name: "Anudeep",
        age: 25,
        email: "anudeep@example.com"
    }];

    return(
        arr.map((item) => {
            return item.name;
        })
        // <div>
        //     <h1>{arr[0].name}</h1>
        //     <p>Age: {arr[0].age}</p>
        //     <p>Email: {arr[0].email}</p>
        // </div>
    );
 }

export default SampleArray;