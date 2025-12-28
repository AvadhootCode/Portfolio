import { useState } from "react";

function Contact({email}){
    const [name, setName] = useState("");
    const [error , setError] = useState("");

    const handleSubmit = () => {
        if (name.trim() === ""){
            setError("Name is required");
        }else{
            setError("");
            alert("Form Submitted successfuly");
        }
    };
    return(
        <section>
            <h2>Contact</h2>
            <p>Email : {email}</p>
            <input 
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e)=> setName(e.target.value)}
            />
            { error && <p style={{color:"red" }}>{error}</p>}
            <button onClick={handleSubmit}>Submit</button>
        </section>
    );
}
export default Contact;