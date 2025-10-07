import {useState} from "react";

export default function  Card ()  {
    let [name , setName] = useState("Ali");
    function editName (name) {
        setName(name);
    }
    return (
        <>
            <div>
                <p>{name}</p>
                <button onClick={()=> editName("Ubaydullayev")}>btn</button>
                card page
            </div>
        </>
    )
}
