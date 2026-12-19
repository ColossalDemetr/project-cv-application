import Field from "./Field.jsx";
import { useState } from "react";

export default function GeneralInfo() {
    const [inputFirstName, setInputFirstName] = useState('');
    const [inputEmail, setInputEmail] = useState('');
    const [inputPhoneNumber, setInputPhoneNumber] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);

    function handleFirstName(e) {
        setInputFirstName(e.target.value)
    }

    function handleEmail(e) {
        setInputEmail(e.target.value)
    }

    function handlePhoneNumber(e) {
        setInputPhoneNumber(e.target.value);

    }

    function handleSubmit(e) {
        e.preventDefault()
        setIsSubmitted(true);
    }

    function handleEditGeneralInfo() {
        setIsSubmitted(false);
    }


    if (!isSubmitted) {
        return(
            <div className="fieldInfo">
                <h2>General info</h2>

                <form onSubmit={handleSubmit}>
                    <Field 
                        id="first-name"
                        text="First-name: "
                        type="text"
                        value={inputFirstName}
                        onChange={handleFirstName}
                    />

                    <Field 
                        id="email"
                        text="Email: "
                        type="email"
                        value={inputEmail}
                        onChange={handleEmail}
                    />    

                    <Field 
                        id="phone"
                        text="Phone number: "
                        type="tel"
                        value={inputPhoneNumber}
                        onChange={handlePhoneNumber}
                    />                                           

                    <button type="submit" className="submit-btn">Submit</button>
                </form>

            </div>
        );
    } else {
        return (
            <div>
                <h2>General info</h2>
                <p>First name: <b>{inputFirstName}</b></p>
                <p>Email: <b>{inputEmail}</b></p>
                <p>Phone number: <b>{inputPhoneNumber}</b></p>
                <button 
                    type="button" 
                    onClick={handleEditGeneralInfo}
                    className="edit-btn">
                    Edit
                </button>
            </div>
        )
    }

}